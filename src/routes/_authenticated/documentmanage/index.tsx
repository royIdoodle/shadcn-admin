import { createFileRoute } from '@tanstack/react-router'
import { DocumentManage } from '@/features/documentmanage'

export const Route = createFileRoute('/_authenticated/documentmanage/')({
  component: () => (
    <div className='space-y-4'>
      <div className='flex justify-between items-center'>
        <h1 className='text-2xl font-bold tracking-tight'>文档管理</h1>
        <p className='text-muted-foreground'>上传、管理和下载您的文档</p>
      </div>
      <DocumentManage />
    </div>
  ),
})
