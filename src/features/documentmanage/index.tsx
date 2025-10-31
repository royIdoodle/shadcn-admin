import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Upload, Trash2, Download, Eye } from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
  content: File;
}

interface DocumentManageProps {
  allowedTypes?: string[];
  minSize?: number; // in bytes
  maxSize?: number; // in bytes
  watermarkText?: string;
}

const DocumentManage: React.FC<DocumentManageProps> = ({
  allowedTypes = [
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'image/png',
    'image/jpeg',
    'image/gif',
  ],
  minSize = 1024 * 1024, // 1MB
  maxSize = 800 * 1024 * 1024, // 800MB
  watermarkText = 'Confidential',
}) => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [documentToDownload, setDocumentToDownload] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 检查文件类型（通过文件签名，而非仅扩展名）
  const checkFileType = async (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const arr = new Uint8Array(e.target?.result as ArrayBuffer).subarray(0, 4);
        let header = '';
        for (let i = 0; i < arr.length; i++) {
          header += arr[i].toString(16);
        }

        // 文件签名映射
        const signatures: Record<string, string[]> = {
          'application/msword': ['d0cf11e0'], // .doc
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['504b0304'], // .docx (zip)
          'text/plain': ['efbbbf', 'feff', 'fffe', '0000feff'], // UTF-8, UTF-16 BE, UTF-16 LE, UTF-32 BE
          'image/png': ['89504e47'],
          'image/jpeg': ['ffd8ffe0', 'ffd8ffe1', 'ffd8ffe2'],
          'image/gif': ['47494638'],
        };

        const fileType = Object.keys(signatures).find((type) => signatures[type].includes(header));
        resolve(allowedTypes.includes(fileType || ''));
      };
      reader.readAsArrayBuffer(file.slice(0, 4));
    });
  };

  // 为图片添加水印
  const addWatermarkToImage = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');

          if (!ctx) reject(new Error('无法获取画布上下文'));

          // 绘制原始图片
          ctx?.drawImage(img, 0, 0);

          // 添加水印
          if (ctx) {
            ctx.font = '24px Arial';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(watermarkText, canvas.width / 2, canvas.height / 2);
          }

          // 转换为Blob
          canvas.toBlob((blob) => {
            if (!blob) reject(new Error('无法创建Blob'));
            resolve(blob);
          }, file.type);
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  // 为Word文档添加水印（占位符，生产环境需使用专业库）
  const addWatermarkToWord = (file: File): Promise<Blob> => {
    return new Promise((resolve) => {
      // 简化处理，直接返回原文件
      // 生产环境建议使用PizZip等库修改Word文档
      resolve(file);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    for (const file of files) {
      // 检查文件大小
      if (file.size < minSize || file.size > maxSize) {
        toast.error(`${file.name} 的大小不在允许范围内（1MB - 800MB）`);
        continue;
      }

      // 检查文件类型（通过签名）
      const isAllowed = await checkFileType(file);
      if (!isAllowed) {
        toast.error(`${file.name} 的类型不被允许`);
        continue;
      }

      // 添加水印（如果需要）
      let processedFile = file;
      if (file.type.startsWith('image/')) {
        try {
          processedFile = new File([await addWatermarkToImage(file)], file.name, { type: file.type });
        } catch (error) {
          toast.error(`无法为 ${file.name} 添加水印`);
          continue;
        }
      } else if (
        file.type === 'application/msword' ||
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ) {
        try {
          processedFile = new File([await addWatermarkToWord(file)], file.name, { type: file.type });
        } catch (error) {
          toast.error(`无法为 ${file.name} 添加水印`);
          continue;
        }
      }

      // 添加到文档列表
      const newDocument: Document = {
        id: crypto.randomUUID(),
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: new Date(),
        content: processedFile,
      };

      setDocuments((prev) => [...prev, newDocument]);
    }

    // 清空文件输入
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleDelete = (id: string) => {
    setDocumentToDelete(id);
    setIsDeleting(true);
  };

  const confirmDelete = () => {
    if (documentToDelete) {
      setDocuments((prev) => prev.filter((doc) => doc.id !== documentToDelete));
      setIsDeleting(false);
      setDocumentToDelete(null);
      toast.success('文档已删除');
    }
  };

  const handleDownload = (id: string) => {
    // 检查设备内存（占位符）
    const memoryAvailable = navigator.deviceMemory || 8; // 默认假设8GB
    if (memoryAvailable < 4) {
      toast.warning('您的设备内存可能不足，下载大文件时可能出现问题');
    }

    setDocumentToDownload(id);
    setIsDownloading(true);
  };

  const confirmDownload = () => {
    if (documentToDownload) {
      const document = documents.find((doc) => doc.id === documentToDownload);
      if (document) {
        const url = URL.createObjectURL(document.content);
        const a = document.createElement('a');
        a.href = url;
        a.download = document.name;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('文档已下载');
      }

      setIsDownloading(false);
      setDocumentToDownload(null);
    }
  };

  const handlePreview = (id: string) => {
    const document = documents.find((doc) => doc.id === id);
    if (document) {
      const url = URL.createObjectURL(document.content);
      window.open(url, '_blank');
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-4">
      {/* 上传按钮 */}
      <div className="flex justify-start">
        <Button onClick={handleUpload} leftIcon={<Upload />}>
          上传文档
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={allowedTypes.join(',')}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* 文档列表 */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>名称</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>大小</TableHead>
              <TableHead>上传时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell>{doc.name}</TableCell>
                <TableCell>{doc.type.split('/')[1]}</TableCell>
                <TableCell>{(doc.size / 1024 / 1024).toFixed(2)} MB</TableCell>
                <TableCell>{doc.uploadedAt.toLocaleString()}</TableCell>
                <TableCell className="flex space-x-2">
                  <Button variant="ghost" size="icon" onClick={() => handlePreview(doc.id)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDownload(doc.id)}>
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(doc.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}

            {documents.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  暂无上传的文档
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* 删除确认对话框 */}
      <Dialog open={isDeleting} onOpenChange={setIsDeleting}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认删除</DialogTitle>
            <DialogDescription>
              您确定要删除此文档吗？此操作无法撤销。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleting(false)}>
              取消
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              删除
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 下载确认对话框 */}
      <Dialog open={isDownloading} onOpenChange={setIsDownloading}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认下载</DialogTitle>
            <DialogDescription>
              请确认您要下载此文档。下载位置由浏览器设置控制。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDownloading(false)}>
              取消
            </Button>
            <Button onClick={confirmDownload}>
              下载
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DocumentManage;