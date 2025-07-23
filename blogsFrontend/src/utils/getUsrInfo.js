import axios from 'axios';
import { UAParser } from 'ua-parser-js';

const getUsrInfo = async () => {
  const parser = new UAParser();
  const uaResult = parser.getResult();

  const ipinfo = await axios.get('https://ipapi.co/json').then((res) => res.data);
  const { ip, city, region, country_name } = ipinfo;

  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const timeString = `${hours}:${minutes}:${seconds}`;

  return {
    device: uaResult.device.type || 'desktop',
    browser: uaResult.browser.name,
    os: uaResult.os.name,
    IPAdd: ip,
    location: `${city}, ${region}, ${country_name}`,
    Date: new Date().toDateString(),
    Time: timeString
  };
};

export default getUsrInfo;