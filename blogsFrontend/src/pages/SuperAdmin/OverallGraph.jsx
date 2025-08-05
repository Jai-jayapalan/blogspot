import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { assets } from '@/assets/assets'
import { fetchViewsPerMonth, fetchAdminBlogStats } from '../../utils/statsData';

const OverallGraph = () => {
  const [viewsData, setViewsData] = useState([]);
  const [adminStats, setAdminStats] = useState([]);

  useEffect(() => {
    fetchViewsPerMonth().then(setViewsData);
    fetchAdminBlogStats().then(setAdminStats);
  }, []);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul',
    'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const barOption = {
    title: { text: 'Monthly Views', left: 'center' },
    tooltip: {},
    xAxis: {
      type: 'category',
      data: months
    },
    yAxis: {
      type: 'value',
      name: 'Views'
    },
    series: [
      {
        type: 'bar',
        data: months.map((_, index) => {
          const monthData = viewsData.find(d => d._id === index + 1);
          return monthData ? monthData.totalViews : 0;
        }),
        itemStyle: {
          color: '#4A90E2'
        }
      }
    ]
  };

  const pieOption = {
    title: { text: 'Blogs per Admin', left: 'center' },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} blogs ({d}%)'
    },
    series: [
      {
        type: 'pie',
        radius: '50%',
        data: adminStats.map(d => ({
          name: d.adminName,
          value: d.totalBlogs
        })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  };

  return (
    <div className='flex-1 p-4 sm:p-6 md:p-10 bg-blue-50/50 min-h-screen'>
      <div className='flex items-center gap-3 m-4 mt-6 text-gray-600'>
        <img src={assets.dashboard_icon_4} alt="" />
        <p>Statistics</p>
      </div>
      <div className="flex flex-col lg:flex-row flex-wrap gap-6 p-4">
        <div className="flex-1 min-w-[280px] max-w-full lg:max-w-[48%] bg-white shadow rounded-lg p-4 w-full">
          <ReactECharts option={barOption} style={{ height: 400, width: '100%' }} />
        </div>

        <div className="flex-1 min-w-[280px] max-w-full lg:max-w-[48%] bg-white shadow rounded-lg p-4 w-full">
          <ReactECharts option={pieOption} style={{ height: 400, width: '100%' }} />
        </div>
      </div>
    </div>
  );
};

export default OverallGraph;