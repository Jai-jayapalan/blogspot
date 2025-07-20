import axios from 'axios';
import { UAParser } from 'ua-parser-js';

const getUsrInfo = async () => {
  const parser = new UAParser();
  const uaResult = parser.getResult();

  const ipinfo = await axios.get('https://ipapi.co/json').then((res) => res.data);
  const { ip, city, region, country_name } = ipinfo;

  return {
    device: uaResult.device.type || 'desktop',
    browser: uaResult.browser.name,
    os: uaResult.os.name,
    IPAdd: ip,
    location: `${city}, ${region}, ${country_name}`,
    time: new Date().toDateString()
  };
};

export default getUsrInfo;