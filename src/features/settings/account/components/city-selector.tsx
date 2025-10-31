import { useEffect, useState } from 'react'
import { CaretSortIcon, CheckIcon } from '@radix-ui/react-icons'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

interface CitySelectorProps {
  province: string
  city: string
  district: string
  onProvinceChange: (province: string) => void
  onCityChange: (city: string) => void
  onDistrictChange: (district: string) => void
}

interface Region {
  code: string
  name: string
}

interface City {
  code: string
  name: string
  districts: Region[]
}

interface Province {
  code: string
  name: string
  cities: City[]
}

export function CitySelector({ 
  province, 
  city, 
  district, 
  onProvinceChange, 
  onCityChange, 
  onDistrictChange 
}: CitySelectorProps) {
  const [provinces, setProvinces] = useState<Province[]>([])
  const [cities, setCities] = useState<City[]>([])
  const [districts, setDistricts] = useState<Region[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 获取省份列表
  const fetchProvinces = async () => {
    setLoading(true)
    setError(null)
    try {
      // 使用通用的城市选择公共API
      // 这里使用民政部全国行政区划信息查询接口（示例URL，实际项目中需替换为真实接口）
      const response = await fetch('https://apis.map.qq.com/ws/district/v1/list?key=YOUR_API_KEY')
      
      // 如果接口调用失败，使用模拟数据作为备选
      if (!response.ok) {
        throw new Error('Failed to fetch provinces')
      }
      
      const data = await response.json()
      
      // 处理API返回的数据格式
      if (data.status === 0 && data.result && data.result[0]) {
        const provinceData = data.result[0].map((p: any) => ({
          code: p.id,
          name: p.name,
          cities: []
        }))
        setProvinces(provinceData)
      } else {
        // 使用模拟数据作为备选
        setProvinces(getMockProvinces())
      }
    } catch (err) {
      setError('获取省份信息失败，使用模拟数据')
      // 使用模拟数据作为备选
      setProvinces(getMockProvinces())
    } finally {
      setLoading(false)
    }
  }

  // 获取城市列表
  const fetchCities = async (provinceCode: string) => {
    setLoading(true)
    setError(null)
    try {
      // 使用通用的城市选择公共API
      const response = await fetch(`https://apis.map.qq.com/ws/district/v1/getchildren?id=${provinceCode}&key=YOUR_API_KEY`)
      
      // 如果接口调用失败，使用模拟数据作为备选
      if (!response.ok) {
        throw new Error('Failed to fetch cities')
      }
      
      const data = await response.json()
      
      // 处理API返回的数据格式
      if (data.status === 0 && data.result && data.result[0]) {
        const cityData = data.result[0].map((c: any) => ({
          code: c.id,
          name: c.name,
          districts: []
        }))
        setCities(cityData)
        // 重置城市和区县选择
        onCityChange('')
        onDistrictChange('')
      } else {
        // 使用模拟数据作为备选
        setCities(getMockCities(provinceCode))
        onCityChange('')
        onDistrictChange('')
      }
    } catch (err) {
      setError('获取城市信息失败，使用模拟数据')
      // 使用模拟数据作为备选
      setCities(getMockCities(provinceCode))
      onCityChange('')
      onDistrictChange('')
    } finally {
      setLoading(false)
    }
  }

  // 获取区县列表
  const fetchDistricts = async (cityCode: string) => {
    setLoading(true)
    setError(null)
    try {
      // 使用通用的城市选择公共API
      const response = await fetch(`https://apis.map.qq.com/ws/district/v1/getchildren?id=${cityCode}&key=YOUR_API_KEY`)
      
      // 如果接口调用失败，使用模拟数据作为备选
      if (!response.ok) {
        throw new Error('Failed to fetch districts')
      }
      
      const data = await response.json()
      
      // 处理API返回的数据格式
      if (data.status === 0 && data.result && data.result[0]) {
        const districtData = data.result[0].map((d: any) => ({
          code: d.id,
          name: d.name
        }))
        setDistricts(districtData)
        // 重置区县选择
        onDistrictChange('')
      } else {
        // 使用模拟数据作为备选
        setDistricts(getMockDistricts(cityCode))
        onDistrictChange('')
      }
    } catch (err) {
      setError('获取区县信息失败，使用模拟数据')
      // 使用模拟数据作为备选
      setDistricts(getMockDistricts(cityCode))
      onDistrictChange('')
    } finally {
      setLoading(false)
    }
  }

  // 模拟省份数据
  const getMockProvinces = (): Province[] => [
    { code: '110000', name: '北京市', cities: [] },
    { code: '120000', name: '天津市', cities: [] },
    { code: '310000', name: '上海市', cities: [] },
    { code: '440000', name: '广东省', cities: [] },
    { code: '320000', name: '江苏省', cities: [] },
    { code: '330000', name: '浙江省', cities: [] },
    { code: '510000', name: '四川省', cities: [] },
    { code: '420000', name: '湖北省', cities: [] },
    { code: '430000', name: '湖南省', cities: [] },
    { code: '350000', name: '福建省', cities: [] }
  ]

  // 模拟城市数据
  const getMockCities = (provinceCode: string): City[] => {
    switch (provinceCode) {
      case '110000':
        return [{ code: '110100', name: '北京市', districts: [] }]
      case '120000':
        return [{ code: '120100', name: '天津市', districts: [] }]
      case '310000':
        return [{ code: '310100', name: '上海市', districts: [] }]
      case '440000':
        return [
          { code: '440100', name: '广州市', districts: [] },
          { code: '440300', name: '深圳市', districts: [] },
          { code: '440400', name: '珠海市', districts: [] },
          { code: '440500', name: '汕头市', districts: [] }
        ]
      case '320000':
        return [
          { code: '320100', name: '南京市', districts: [] },
          { code: '320200', name: '无锡市', districts: [] },
          { code: '320500', name: '苏州市', districts: [] }
        ]
      default:
        return [{ code: `${provinceCode.substring(0, 2)}0100`, name: '省会城市', districts: [] }]
    }
  }

  // 模拟区县数据
  const getMockDistricts = (cityCode: string): Region[] => {
    switch (cityCode) {
      case '110100':
        return [
          { code: '110101', name: '东城区' },
          { code: '110102', name: '西城区' },
          { code: '110105', name: '朝阳区' },
          { code: '110106', name: '丰台区' },
          { code: '110107', name: '石景山区' },
          { code: '110108', name: '海淀区' }
        ]
      case '440100':
        return [
          { code: '440103', name: '荔湾区' },
          { code: '440104', name: '越秀区' },
          { code: '440105', name: '海珠区' },
          { code: '440106', name: '天河区' },
          { code: '440107', name: '黄埔区' },
          { code: '440108', name: '白云区' }
        ]
      case '440300':
        return [
          { code: '440303', name: '罗湖区' },
          { code: '440304', name: '福田区' },
          { code: '440305', name: '南山区' },
          { code: '440306', name: '宝安区' },
          { code: '440307', name: '龙岗区' },
          { code: '440308', name: '盐田区' }
        ]
      default:
        return [
          { code: `${cityCode}01`, name: '市辖区1' },
          { code: `${cityCode}02`, name: '市辖区2' },
          { code: `${cityCode}03`, name: '市辖区3' }
        ]
    }
  }

  // 初始化获取省份列表
  useEffect(() => {
    fetchProvinces()
  }, [])

  // 当省份变化时，获取对应城市列表
  useEffect(() => {
    if (province) {
      fetchCities(province)
    } else {
      setCities([])
      setDistricts([])
      onCityChange('')
      onDistrictChange('')
    }
  }, [province, onCityChange, onDistrictChange])

  // 当城市变化时，获取对应区县列表
  useEffect(() => {
    if (city) {
      fetchDistricts(city)
    } else {
      setDistricts([])
      onDistrictChange('')
    }
  }, [city, onDistrictChange])

  // 获取省份名称
  const getProvinceName = (code: string) => {
    return provinces.find(p => p.code === code)?.name || ''
  }

  // 获取城市名称
  const getCityName = (code: string) => {
    return cities.find(c => c.code === code)?.name || ''
  }

  // 获取区县名称
  const getDistrictName = (code: string) => {
    return districts.find(d => d.code === code)?.name || ''
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {error && (
        <div className="md:col-span-3 text-sm text-amber-500 mb-2">
          {error}
        </div>
      )}
      
      {/* 省份选择 */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className={cn(
              'justify-between',
              !province && 'text-muted-foreground'
            )}
            disabled={loading && !province}
          >
            {province ? getProvinceName(province) : '选择省份'}
            <CaretSortIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="搜索省份..." />
            <CommandEmpty>未找到省份</CommandEmpty>
            <CommandGroup>
              <CommandList>
                {provinces.map((p) => (
                  <CommandItem
                    key={p.code}
                    value={p.name}
                    onSelect={() => onProvinceChange(p.code)}
                  >
                    <CheckIcon
                      className={cn(
                        'size-4',
                        province === p.code ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                    {p.name}
                  </CommandItem>
                ))}
              </CommandList>
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>

      {/* 城市选择 */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className={cn(
              'justify-between',
              !city && 'text-muted-foreground'
            )}
            disabled={loading || !province}
          >
            {city ? getCityName(city) : '选择城市'}
            <CaretSortIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="搜索城市..." />
            <CommandEmpty>未找到城市</CommandEmpty>
            <CommandGroup>
              <CommandList>
                {cities.map((c) => (
                  <CommandItem
                    key={c.code}
                    value={c.name}
                    onSelect={() => onCityChange(c.code)}
                  >
                    <CheckIcon
                      className={cn(
                        'size-4',
                        city === c.code ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                    {c.name}
                  </CommandItem>
                ))}
              </CommandList>
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>

      {/* 区县选择 */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className={cn(
              'justify-between',
              !district && 'text-muted-foreground'
            )}
            disabled={loading || !city}
          >
            {district ? getDistrictName(district) : '选择区县'}
            <CaretSortIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="搜索区县..." />
            <CommandEmpty>未找到区县</CommandEmpty>
            <CommandGroup>
              <CommandList>
                {districts.map((d) => (
                  <CommandItem
                    key={d.code}
                    value={d.name}
                    onSelect={() => onDistrictChange(d.code)}
                  >
                    <CheckIcon
                      className={cn(
                        'size-4',
                        district === d.code ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                    {d.name}
                  </CommandItem>
                ))}
              </CommandList>
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}