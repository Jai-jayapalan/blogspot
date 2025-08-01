import axios from "axios";

export const fetchViewsPerMonth = async () => {
  const { data } = await axios.get('/api/v1/superadmin/stats/views-per-month');
  return data.data;
};

export const fetchAdminBlogStats = async () => {
  const { data } = await axios.get('/api/v1/superadmin/stats/admin-blog-stats');
  return data.data;
};

export const fetchEachAdminBlogStats = async () => {
  const { data } = await axios.get('/api/v1/admin/stats-per-year')
  return data.data
}