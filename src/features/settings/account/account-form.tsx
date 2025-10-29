import { z } from 'zod'
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { CaretSortIcon, CheckIcon } from '@radix-ui/react-icons'
import { zodResolver } from '@hookform/resolvers/zod'
import { showSubmittedData } from '@/lib/show-submitted-data'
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
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { DatePicker } from '@/components/date-picker'

const languages = [
  { label: 'English', value: 'en' },
  { label: 'French', value: 'fr' },
  { label: 'German', value: 'de' },
  { label: 'Spanish', value: 'es' },
  { label: 'Portuguese', value: 'pt' },
  { label: 'Russian', value: 'ru' },
  { label: 'Japanese', value: 'ja' },
  { label: 'Korean', value: 'ko' },
  { label: 'Chinese', value: 'zh' },
] as const

const accountFormSchema = z.object({
  name: z
    .string()
    .min(1, 'Please enter your name.')
    .min(2, 'Name must be at least 2 characters.')
    .max(30, 'Name must not be longer than 30 characters.'),
  dob: z.date('Please select your date of birth.'),
  language: z.string('Please select a language.'),
  province: z.string('Please select a province.'),
  city: z.string('Please select a city.'),
  district: z.string('Please select a district.'),
})

type AccountFormValues = z.infer<typeof accountFormSchema>

// This can come from your database or API.
const defaultValues: Partial<AccountFormValues> = {
  name: '',
  province: '',
  city: '',
  district: '',
}

export function AccountForm() {
  const form = useForm<AccountFormValues>({
    resolver: zodResolver(accountFormSchema),
    defaultValues,
  })
  
  const [provinces, setProvinces] = useState<{ label: string; value: string }[]>([])
  const [cities, setCities] = useState<{ label: string; value: string }[]>([])
  const [districts, setDistricts] = useState<{ label: string; value: string }[]>([])
  const [isLoading, setIsLoading] = useState(false)
  
  // 模拟获取省份数据的API调用
  const fetchProvinces = async () => {
    setIsLoading(true)
    try {
      // 在实际项目中，这里应该调用真实的API
      // 这里使用模拟数据
      const mockProvinces = [
        { label: '北京市', value: '110000' },
        { label: '上海市', value: '310000' },
        { label: '广东省', value: '440000' },
        { label: '江苏省', value: '320000' },
        { label: '浙江省', value: '330000' },
        { label: '四川省', value: '510000' },
        { label: '山东省', value: '370000' },
        { label: '河南省', value: '410000' },
        { label: '湖北省', value: '420000' },
        { label: '湖南省', value: '430000' },
        { label: '福建省', value: '350000' },
        { label: '安徽省', value: '340000' },
        { label: '河北省', value: '130000' },
        { label: '陕西省', value: '610000' },
        { label: '黑龙江省', value: '230000' },
        { label: '辽宁省', value: '210000' },
        { label: '山西省', value: '140000' },
        { label: '江西省', value: '360000' },
        { label: '云南省', value: '530000' },
        { label: '吉林省', value: '220000' },
        { label: '贵州省', value: '520000' },
        { label: '甘肃省', value: '620000' },
        { label: '内蒙古自治区', value: '150000' },
        { label: '重庆市', value: '500000' },
        { label: '天津市', value: '120000' },
        { label: '新疆维吾尔自治区', value: '650000' },
        { label: '广西壮族自治区', value: '450000' },
        { label: '宁夏回族自治区', value: '640000' },
        { label: '青海省', value: '630000' },
        { label: '西藏自治区', value: '540000' },
        { label: '海南省', value: '460000' },
      ]
      setProvinces(mockProvinces)
    } catch (error) {
      console.error('Failed to fetch provinces:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  // 模拟获取城市数据的API调用
  const fetchCities = async (provinceCode: string) => {
    setIsLoading(true)
    try {
      // 在实际项目中，这里应该调用真实的API，传入省份代码
      // 这里使用模拟数据
      const mockCities: Record<string, { label: string; value: string }[]> = {
        '110000': [{ label: '北京市', value: '110100' }],
        '310000': [{ label: '上海市', value: '310100' }],
        '440000': [
          { label: '广州市', value: '440100' },
          { label: '深圳市', value: '440300' },
          { label: '珠海市', value: '440400' },
          { label: '汕头市', value: '440500' },
        ],
        '320000': [
          { label: '南京市', value: '320100' },
          { label: '无锡市', value: '320200' },
          { label: '徐州市', value: '320300' },
          { label: '常州市', value: '320400' },
        ],
        '330000': [
          { label: '杭州市', value: '330100' },
          { label: '宁波市', value: '330200' },
          { label: '温州市', value: '330300' },
          { label: '嘉兴市', value: '330400' },
        ],
      }
      
      const citiesData = mockCities[provinceCode] || []
      setCities(citiesData)
      // 重置城市和区县
      form.setValue('city', '')
      form.setValue('district', '')
      setDistricts([])
    } catch (error) {
      console.error('Failed to fetch cities:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  // 模拟获取区县数据的API调用
  const fetchDistricts = async (cityCode: string) => {
    setIsLoading(true)
    try {
      // 在实际项目中，这里应该调用真实的API，传入城市代码
      // 这里使用模拟数据
      const mockDistricts: Record<string, { label: string; value: string }[]> = {
        '110100': [
          { label: '东城区', value: '110101' },
          { label: '西城区', value: '110102' },
          { label: '朝阳区', value: '110105' },
          { label: '海淀区', value: '110108' },
        ],
        '310100': [
          { label: '黄浦区', value: '310101' },
          { label: '徐汇区', value: '310104' },
          { label: '长宁区', value: '310105' },
          { label: '静安区', value: '310106' },
        ],
        '440100': [
          { label: '天河区', value: '440106' },
          { label: '越秀区', value: '440104' },
          { label: '海珠区', value: '440105' },
          { label: '白云区', value: '440111' },
        ],
        '440300': [
          { label: '福田区', value: '440304' },
          { label: '罗湖区', value: '440303' },
          { label: '南山区', value: '440305' },
          { label: '宝安区', value: '440306' },
        ],
      }
      
      const districtsData = mockDistricts[cityCode] || []
      setDistricts(districtsData)
      // 重置区县
      form.setValue('district', '')
    } catch (error) {
      console.error('Failed to fetch districts:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  // 监听省份变化，获取对应的城市列表
  useEffect(() => {
    const provinceValue = form.watch('province')
    if (provinceValue) {
      fetchCities(provinceValue)
    }
  }, [form.watch('province')])
  
  // 监听城市变化，获取对应的区县列表
  useEffect(() => {
    const cityValue = form.watch('city')
    if (cityValue) {
      fetchDistricts(cityValue)
    }
  }, [form.watch('city')])
  
  // 组件加载时获取省份列表
  useEffect(() => {
    fetchProvinces()
  }, [])

  function onSubmit(data: AccountFormValues) {
    showSubmittedData(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        <FormField
          control={form.control}
          name='name'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder='Your name' {...field} />
              </FormControl>
              <FormDescription>
                This is the name that will be displayed on your profile and in
                emails.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='dob'
          render={({ field }) => (
            <FormItem className='flex flex-col'>
              <FormLabel>Date of birth</FormLabel>
              <DatePicker selected={field.value} onSelect={field.onChange} />
              <FormDescription>
                Your date of birth is used to calculate your age.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='language'
          render={({ field }) => (
            <FormItem className='flex flex-col'>
              <FormLabel>Language</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant='outline'
                      role='combobox'
                      className={cn(
                        'w-[200px] justify-between',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value
                        ? languages.find(
                            (language) => language.value === field.value
                          )?.label
                        : 'Select language'}
                      <CaretSortIcon className='ms-2 h-4 w-4 shrink-0 opacity-50' />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className='w-[200px] p-0'>
                  <Command>
                    <CommandInput placeholder='Search language...' />
                    <CommandEmpty>No language found.</CommandEmpty>
                    <CommandGroup>
                      <CommandList>
                        {languages.map((language) => (
                          <CommandItem
                            value={language.label}
                            key={language.value}
                            onSelect={() => {
                              form.setValue('language', language.value)
                            }}
                          >
                            <CheckIcon
                              className={cn(
                                'size-4',
                                language.value === field.value
                                  ? 'opacity-100'
                                  : 'opacity-0'
                              )}
                            />
                            {language.label}
                          </CommandItem>
                        ))}
                      </CommandList>
                    </CommandGroup>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormDescription>
                This is the language that will be used in the dashboard.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* 城市选择部分 */}
        <div className='space-y-6'>
          <h3 className='text-lg font-medium'>Location</h3>
          
          <FormField
            control={form.control}
            name='province'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>Province</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant='outline'
                        role='combobox'
                        className={cn(
                          'w-[200px] justify-between',
                          !field.value && 'text-muted-foreground'
                        )}
                        disabled={isLoading}
                      >
                        {field.value
                          ? provinces.find(
                              (province) => province.value === field.value
                            )?.label
                          : 'Select province'}
                        <CaretSortIcon className='ms-2 h-4 w-4 shrink-0 opacity-50' />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-[200px] p-0'>
                    <Command>
                      <CommandInput placeholder='Search province...' />
                      <CommandEmpty>No province found.</CommandEmpty>
                      <CommandGroup>
                        <CommandList>
                          {provinces.map((province) => (
                            <CommandItem
                              value={province.label}
                              key={province.value}
                              onSelect={() => {
                                form.setValue('province', province.value)
                              }}
                            >
                              <CheckIcon
                                className={cn(
                                  'size-4',
                                  province.value === field.value
                                    ? 'opacity-100'
                                    : 'opacity-0'
                                )}
                              />
                              {province.label}
                            </CommandItem>
                          ))}
                        </CommandList>
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormDescription>
                  Select your province.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name='city'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>City</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant='outline'
                        role='combobox'
                        className={cn(
                          'w-[200px] justify-between',
                          !field.value && 'text-muted-foreground'
                        )}
                        disabled={isLoading || !form.watch('province')}
                      >
                        {field.value
                          ? cities.find(
                              (city) => city.value === field.value
                            )?.label
                          : 'Select city'}
                        <CaretSortIcon className='ms-2 h-4 w-4 shrink-0 opacity-50' />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-[200px] p-0'>
                    <Command>
                      <CommandInput placeholder='Search city...' />
                      <CommandEmpty>No city found.</CommandEmpty>
                      <CommandGroup>
                        <CommandList>
                          {cities.map((city) => (
                            <CommandItem
                              value={city.label}
                              key={city.value}
                              onSelect={() => {
                                form.setValue('city', city.value)
                              }}
                            >
                              <CheckIcon
                                className={cn(
                                  'size-4',
                                  city.value === field.value
                                    ? 'opacity-100'
                                    : 'opacity-0'
                                )}
                              />
                              {city.label}
                            </CommandItem>
                          ))}
                        </CommandList>
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormDescription>
                  Select your city.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name='district'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>District</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant='outline'
                        role='combobox'
                        className={cn(
                          'w-[200px] justify-between',
                          !field.value && 'text-muted-foreground'
                        )}
                        disabled={isLoading || !form.watch('city')}
                      >
                        {field.value
                          ? districts.find(
                              (district) => district.value === field.value
                            )?.label
                          : 'Select district'}
                        <CaretSortIcon className='ms-2 h-4 w-4 shrink-0 opacity-50' />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-[200px] p-0'>
                    <Command>
                      <CommandInput placeholder='Search district...' />
                      <CommandEmpty>No district found.</CommandEmpty>
                      <CommandGroup>
                        <CommandList>
                          {districts.map((district) => (
                            <CommandItem
                              value={district.label}
                              key={district.value}
                              onSelect={() => {
                                form.setValue('district', district.value)
                              }}
                            >
                              <CheckIcon
                                className={cn(
                                  'size-4',
                                  district.value === field.value
                                    ? 'opacity-100'
                                    : 'opacity-0'
                                )}
                              />
                              {district.label}
                            </CommandItem>
                          ))}
                        </CommandList>
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormDescription>
                  Select your district.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <Button type='submit'>Update account</Button>
      </form>
    </Form>
  )
}
