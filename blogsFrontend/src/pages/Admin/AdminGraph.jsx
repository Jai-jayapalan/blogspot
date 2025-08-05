import React, { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { fetchEachAdminBlogStats } from '@/utils/statsData'
import { assets } from '@/assets/assets'

const AdminGraph = () => {
  const [viewsData, setViewsData] = useState([])

  useEffect(() => {
    fetchEachAdminBlogStats().then(setViewsData)
  }, [])

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  const barOption = {
    title: { text: 'Monthly Blog Views', left: 'center' },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'category',
      data: months,
      name: 'Month'
    },
    yAxis: {
      type: 'value',
      name: 'Views'
    },
    series: [
      {
        name: 'Views',
        type: 'bar',
        data: months.map((_, index) => {
          const monthData = viewsData.find(d => d.month === index + 1)
          return monthData ? monthData.totalViews : 0
        }),
        itemStyle: {
          color: '#4A90E2'
        },
        barMaxWidth: 40
      }
    ]
  }

  return (
    <div className='flex-1 min-h-screen p-4 sm:p-6 md:p-10 bg-blue-50/50'>
      <div className='w-full bg-white shadow rounded-lg p-4'>
        <div className='flex items-center gap-3 mb-4 text-gray-600'>
          <img src={assets.dashboard_icon_4} alt="" />
          <p className='text-lg font-semibold'>Total Views</p>
        </div>
        <div className='w-full overflow-x-auto'>
          <div className='min-w-[300px] w-full'>
            <ReactECharts
              option={barOption}
              style={{ height: 400, width: '100%' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminGraph;