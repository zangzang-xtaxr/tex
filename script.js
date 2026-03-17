// iOS 风格天气应用 - JavaScript

// 模拟天气数据
const mockWeatherData = {
    '北京': {
        temp: 26,
        condition: '晴朗',
        high: 30,
        low: 18,
        feelsLike: 28,
        humidity: 45,
        windSpeed: '3级',
        pressure: '1013hPa',
        visibility: '15km',
        uvIndex: '强',
        aqi: 42,
        aqiLevel: '优',
        type: 'sunny'
    },
    '上海': {
        temp: 24,
        condition: '多云',
        high: 27,
        low: 20,
        feelsLike: 26,
        humidity: 65,
        windSpeed: '4级',
        pressure: '1010hPa',
        visibility: '12km',
        uvIndex: '中',
        aqi: 65,
        aqiLevel: '良',
        type: 'cloudy'
    },
    '广州': {
        temp: 29,
        condition: '小雨',
        high: 31,
        low: 24,
        feelsLike: 33,
        humidity: 80,
        windSpeed: '2级',
        pressure: '1008hPa',
        visibility: '8km',
        uvIndex: '弱',
        aqi: 35,
        aqiLevel: '优',
        type: 'rainy'
    },
    '深圳': {
        temp: 30,
        condition: '雷阵雨',
        high: 32,
        low: 26,
        feelsLike: 35,
        humidity: 85,
        windSpeed: '3级',
        pressure: '1006hPa',
        visibility: '6km',
        uvIndex: '弱',
        aqi: 28,
        aqiLevel: '优',
        type: 'storm'
    },
    '杭州': {
        temp: 25,
        condition: '阴天',
        high: 28,
        low: 19,
        feelsLike: 26,
        humidity: 70,
        windSpeed: '3级',
        pressure: '1012hPa',
        visibility: '10km',
        uvIndex: '弱',
        aqi: 55,
        aqiLevel: '良',
        type: 'cloudy'
    },
    '成都': {
        temp: 22,
        condition: '小雨',
        high: 25,
        low: 17,
        feelsLike: 23,
        humidity: 75,
        windSpeed: '2级',
        pressure: '1015hPa',
        visibility: '9km',
        uvIndex: '弱',
        aqi: 48,
        aqiLevel: '优',
        type: 'rainy'
    }
};

// 天气图标 SVG
const weatherIcons = {
    sunny: `<svg viewBox="0 0 100 100" class="sun-icon"><circle cx="50" cy="50" r="20" fill="#FFD93D"/><g class="sun-rays"><line x1="50" y1="10" x2="50" y2="20" stroke="#FFD93D" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="80" x2="50" y2="90" stroke="#FFD93D" stroke-width="4" stroke-linecap="round"/><line x1="10" y1="50" x2="20" y2="50" stroke="#FFD93D" stroke-width="4" stroke-linecap="round"/><line x1="80" y1="50" x2="90" y2="50" stroke="#FFD93D" stroke-width="4" stroke-linecap="round"/><line x1="22" y1="22" x2="29" y2="29" stroke="#FFD93D" stroke-width="4" stroke-linecap="round"/><line x1="71" y1="71" x2="78" y2="78" stroke="#FFD93D" stroke-width="4" stroke-linecap="round"/><line x1="22" y1="78" x2="29" y2="71" stroke="#FFD93D" stroke-width="4" stroke-linecap="round"/><line x1="71" y1="29" x2="78" y2="22" stroke="#FFD93D" stroke-width="4" stroke-linecap="round"/></g></svg>`,

    cloudy: `<svg viewBox="0 0 100 100" class="cloud-icon"><path d="M25,60 Q15,60 15,50 Q15,40 25,40 Q28,25 45,25 Q55,15 70,20 Q85,15 90,30 Q100,35 95,50 Q100,65 85,65 L25,65 Z" fill="rgba(255,255,255,0.9)"/></svg>`,

    rainy: `<svg viewBox="0 0 100 100" class="rain-icon"><path d="M25,50 Q15,50 15,40 Q15,30 25,30 Q28,15 45,15 Q55,5 70,10 Q85,5 90,20 Q100,25 95,40 Q100,55 85,55 L25,55 Z" fill="rgba(200,200,200,0.8)"/><line x1="35" y1="65" x2="30" y2="75" stroke="#5AC8FA" stroke-width="3" stroke-linecap="round"><animate attributeName="y1" values="65;70;65" dur="1s" repeatCount="indefinite"/><animate attributeName="y2" values="75;80;75" dur="1s" repeatCount="indefinite"/></line><line x1="50" y1="65" x2="45" y2="75" stroke="#5AC8FA" stroke-width="3" stroke-linecap="round"><animate attributeName="y1" values="65;70;65" dur="1s" begin="0.3s" repeatCount="indefinite"/><animate attributeName="y2" values="75;80;75" dur="1s" begin="0.3s" repeatCount="indefinite"/></line><line x1="65" y1="65" x2="60" y2="75" stroke="#5AC8FA" stroke-width="3" stroke-linecap="round"><animate attributeName="y1" values="65;70;65" dur="1s" begin="0.6s" repeatCount="indefinite"/><animate attributeName="y2" values="75;80;75" dur="1s" begin="0.6s" repeatCount="indefinite"/></line></svg>`,

    storm: `<svg viewBox="0 0 100 100" class="storm-icon"><path d="M25,50 Q15,50 15,40 Q15,30 25,30 Q28,15 45,15 Q55,5 70,10 Q85,5 90,20 Q100,25 95,40 Q100,55 85,55 L25,55 Z" fill="#4A4A4A"/><polygon points="45,60 35,80 50,80 40,100 60,75 45,75 55,60" fill="#FFD93D"><animate attributeName="opacity" values="1;0;1" dur="0.5s" repeatCount="indefinite"/></polygon></svg>`
};

// 生成24小时预报
function generateHourlyForecast(currentTemp, type) {
    const hourlyData = [];
    const now = new Date().getHours();

    for (let i = 0; i < 24; i++) {
        const hour = (now + i) % 24;
        const hourStr = hour === now ? '现在' : `${hour}:00`;
        const tempChange = Math.sin((i / 24) * Math.PI * 2) * 5;
        const temp = Math.round(currentTemp + tempChange);

        let iconType = type;
        if (type === 'sunny' && (hour < 6 || hour > 18)) {
            iconType = 'cloudy';
        }

        hourlyData.push({
            time: hourStr,
            temp: `${temp}°`,
            icon: weatherIcons[iconType] || weatherIcons.sunny
        });
    }

    return hourlyData;
}

// 生成7天预报
function generateDailyForecast(currentTemp) {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const today = new Date().getDay();
    const dailyData = [];

    const conditions = [
        { type: 'sunny', text: '晴' },
        { type: 'cloudy', text: '多云' },
        { type: 'rainy', text: '小雨' },
        { type: 'sunny', text: '晴' },
        { type: 'cloudy', text: '阴' },
        { type: 'rainy', text: '阵雨' },
        { type: 'sunny', text: '晴' }
    ];

    for (let i = 0; i < 7; i++) {
        const dayIndex = (today + i) % 7;
        const dayName = i === 0 ? '今天' : days[dayIndex];
        const high = currentTemp + Math.floor(Math.random() * 6) - 2;
        const low = high - Math.floor(Math.random() * 8 + 6);
        const condition = conditions[i];

        dailyData.push({
            day: dayName,
            high: `${high}°`,
            low: `${low}°`,
            icon: weatherIcons[condition.type],
            condition: condition.text
        });
    }

    return dailyData;
}

// 渲染24小时预报
function renderHourlyForecast(data) {
    const container = document.getElementById('hourlyForecast');
    container.innerHTML = data.map(item => `
        <div class="hourly-item">
            <span class="hourly-time">${item.time}</span>
            <div class="hourly-icon">${item.icon}</div>
            <span class="hourly-temp">${item.temp}</span>
        </div>
    `).join('');
}

// 渲染7天预报
function renderDailyForecast(data) {
    const container = document.getElementById('dailyForecast');
    const maxTemp = Math.max(...data.map(d => parseInt(d.high)));
    const minTemp = Math.min(...data.map(d => parseInt(d.low)));
    const tempRange = maxTemp - minTemp;

    container.innerHTML = data.map(item => {
        const high = parseInt(item.high);
        const low = parseInt(item.low);
        const left = ((low - minTemp) / tempRange) * 60;
        const width = ((high - low) / tempRange) * 60;

        return `
        <div class="daily-item">
            <span class="daily-day">${item.day}</span>
            <div class="daily-icon">${item.icon}</div>
            <div class="daily-temps">
                <span class="daily-low">${item.low}</span>
                <div class="temp-bar">
                    <div class="temp-bar-fill" style="left: ${left}%; width: ${width}%"></div>
                </div>
                <span class="daily-high">${item.high}</span>
            </div>
        </div>
    `}).join('');
}

// 更新天气显示
function updateWeather(cityName) {
    const data = mockWeatherData[cityName] || mockWeatherData['北京'];

    // 更新城市名
    document.getElementById('cityName').textContent = cityName + '市';

    // 更新温度
    document.getElementById('temperature').textContent = data.temp + '°';

    // 更新天气描述
    document.getElementById('weatherDesc').textContent = data.condition;

    // 更新高低温
    document.getElementById('tempHigh').textContent = data.high + '°';
    document.getElementById('tempLow').textContent = data.low + '°';

    // 更新详情
    document.getElementById('feelsLike').textContent = data.feelsLike + '°';
    document.getElementById('humidity').textContent = data.humidity + '%';
    document.getElementById('windSpeed').textContent = data.windSpeed;
    document.getElementById('pressure').textContent = data.pressure;
    document.getElementById('visibility').textContent = data.visibility;
    document.getElementById('uvIndex').textContent = data.uvIndex;

    // 更新天气图标
    document.getElementById('weatherIcon').innerHTML = weatherIcons[data.type] || weatherIcons.sunny;

    // 更新AQI
    document.getElementById('aqiValue').textContent = data.aqi;
    document.getElementById('aqiBadge').textContent = data.aqiLevel;
    document.getElementById('aqiProgress').style.width = Math.min(data.aqi, 100) + '%';

    // 更新AQI颜色和描述
    const badge = document.getElementById('aqiBadge');
    if (data.aqi <= 50) {
        badge.style.background = '#34C759';
        document.querySelector('.aqi-desc').textContent = '空气清新，适合户外活动';
    } else if (data.aqi <= 100) {
        badge.style.background = '#FF9500';
        document.querySelector('.aqi-desc').textContent = '空气质量一般，敏感人群减少外出';
    } else {
        badge.style.background = '#FF3B30';
        document.querySelector('.aqi-desc').textContent = '空气质量较差，建议佩戴口罩';
    }

    // 更新背景渐变
    updateBackground(data.type);

    // 生成并渲染预报
    const hourlyData = generateHourlyForecast(data.temp, data.type);
    renderHourlyForecast(hourlyData);

    const dailyData = generateDailyForecast(data.temp);
    renderDailyForecast(dailyData);
}

// 根据天气类型更新背景
function updateBackground(type) {
    const bg = document.querySelector('.bg-gradient');

    switch(type) {
        case 'sunny':
            bg.style.background = 'linear-gradient(180deg, #1a2980 0%, #26d0ce 50%, #f6d365 100%)';
            break;
        case 'cloudy':
            bg.style.background = 'linear-gradient(180deg, #4a5568 0%, #718096 50%, #a0aec0 100%)';
            break;
        case 'rainy':
            bg.style.background = 'linear-gradient(180deg, #2c3e50 0%, #4ca1af 100%)';
            break;
        case 'storm':
            bg.style.background = 'linear-gradient(180deg, #141e30 0%, #243b55 100%)';
            break;
        default:
            bg.style.background = 'linear-gradient(180deg, #1a2980 0%, #26d0ce 50%, #f6d365 100%)';
    }
}

// 搜索功能
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const city = this.value.trim();
        if (city) {
            // 检查是否有该城市的数据
            const cityKey = Object.keys(mockWeatherData).find(k => k.includes(city) || city.includes(k));
            if (cityKey) {
                updateWeather(cityKey);
            } else {
                // 如果没有找到，显示北京的数据但更新城市名
                document.getElementById('cityName').textContent = city;
                alert('暂不支持该城市，显示默认数据');
            }
            this.value = '';
        }
    }
});

// 定位按钮
document.getElementById('locationBtn').addEventListener('click', function() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                alert('定位成功！使用当前位置的天气数据');
                updateWeather('北京');
            },
            function(error) {
                alert('无法获取位置信息');
            }
        );
    } else {
        alert('浏览器不支持定位功能');
    }
});

// 初始化
updateWeather('北京');

// 每分钟更新一次温度（模拟）
setInterval(() => {
    const currentTemp = parseInt(document.getElementById('temperature').textContent);
    const variation = Math.random() > 0.5 ? 1 : -1;
    const newTemp = currentTemp + (Math.random() > 0.7 ? variation : 0);
    document.getElementById('temperature').textContent = newTemp + '°';
}, 60000);
