const pageHeader = document.getElementById('pageHeader');
const cityThemeIcon = document.getElementById('cityThemeIcon');

const citySelect = document.getElementById('citySelect');
const checkBtn = document.getElementById('checkBtn');
const gpsBtn = document.getElementById('gpsBtn');
const statusText = document.getElementById('statusText');

const weatherIcon = document.getElementById('weatherIcon');
const cityNameEl = document.getElementById('cityName');
const tempDisplay = document.getElementById('tempDisplay');
const weatherDesc = document.getElementById('weatherDesc');
const feelsLikeEl = document.getElementById('feelsLike');
const rainProbEl = document.getElementById('rainProb');
const windSpeedEl = document.getElementById('windSpeed');

const topAdviceEl = document.getElementById('topAdvice');
const bottomAdviceEl = document.getElementById('bottomAdvice');
const outerAdviceEl = document.getElementById('outerAdvice');
const itemAdviceEl = document.getElementById('itemAdvice');

function applyCityTheme(cityName) {
    const themes = {
        '新竹市': {
            bg: 'linear-gradient(180deg, #A8E6FF 0%, #48CAE4 100%)',
            chip: '🌬️ HSINCHU'
        },
        '台北市': {
            bg: 'linear-gradient(180deg, #CFE2F3 0%, #9FC5E8 100%)',
            chip: '🌦️ TAIPEI'
        },
        '新北市': {
            bg: 'linear-gradient(180deg, #D9D2E9 0%, #B4A7D6 100%)',
            chip: '☁️ NEW TAIPEI'
        },
        '台中市': {
            bg: 'linear-gradient(180deg, #FFF176 0%, #FFB703 100%)',
            chip: '☀️ TAICHUNG'
        },
        '台南市': {
            bg: 'linear-gradient(180deg, #FFE599 0%, #F6B26B 100%)',
            chip: '🌻 TAINAN'
        },
        '高雄市': {
            bg: 'linear-gradient(180deg, #FFADAD 0%, #FF8C42 100%)',
            chip: '🌊 KAOHSIUNG'
        },
        '南投縣': {
            bg: 'linear-gradient(180deg, #C7F9CC 0%, #57CC99 100%)',
            chip: '⛰️ NANTOU'
        },
        '宜蘭縣': {
            bg: 'linear-gradient(180deg, #B8E0D2 0%, #52B788 100%)',
            chip: '☔ YILAN'
        },
        '目前位置': {
            bg: 'linear-gradient(180deg, #FFF176 0%, #FFD166 100%)',
            chip: '📍 MY SPOT'
        }
    };

    const t = themes[cityName] || themes['目前位置'];
    if (pageHeader) pageHeader.style.background = t.bg;
    if (cityThemeIcon) cityThemeIcon.textContent = t.chip;
}

function getWeatherMeta(code) {
    if (code === 0) return { icon: '☀️', text: '晴朗好天氣' };
    if (code === 1) return { icon: '🌤️', text: '大致晴朗' };
    if (code === 2) return { icon: '⛅', text: '多雲時晴' };
    if (code === 3) return { icon: '☁️', text: '陰天' };
    if (code <= 48) return { icon: '🌫️', text: '有霧' };
    if (code <= 55) return { icon: '🌦️', text: '微幅毛毛雨（局部飄雨）' };
    if (code <= 57) return { icon: '🌧️', text: '凍毛毛雨' };
    if (code <= 61) return { icon: '🌦️', text: '零星小雨' };
    if (code <= 65) return { icon: '🌧️', text: '下雨中' };
    if (code <= 67) return { icon: '🌧️', text: '凍雨' };
    if (code <= 77) return { icon: '❄️', text: '降雪' };
    if (code <= 82) return { icon: '🌦️', text: '局部陣雨' };
    return { icon: '⛈️', text: '雷雨天氣' };
}

function getCityTip(cityName) {
    const tips = {
        '新竹市': '💨 新竹特質：風非常大！體感會比氣溫低，建議優先選「防風外套」而不是只穿厚毛衣。',
        '台北市': '🌦️ 台北特質：偏濕冷、容易陰雨，出門記得備折疊傘與防潑水外套。',
        '新北市': '🌦️ 新北特質：部分區域偏濕冷且容易飄雨，早晚通勤多帶一件薄外套。',
        '宜蘭縣': '☔ 宜蘭特質：降雨機率通常偏高，防風防潑水外套與好走的防水鞋很加分。',
        '台中市': '🌤️ 台中特質：白天通常舒適但日夜溫差大，洋蔥式穿法最不容易著涼。',
        '台南市': '☀️ 台南特質：白天陽光強、早晚微涼，注意防曬與薄外套交替穿。',
        '高雄市': '☀️ 高雄特質：天氣偏熱、紫外線強，建議透氣短袖搭配薄防曬外搭。',
        '南投縣': '⛰️ 南投特質：早晚與靠山區氣溫降得快，建議多帶一件保暖外套備用。'
    };
    return tips[cityName] || '';
}

function buildOutfit(feelsLike, rainProb, windSpeed, cityName) {
    let top = '';
    let bottom = '';
    let outer = '';
    const items = [];

    if (feelsLike >= 29) {
        top = '不需發熱衣。穿短袖、無袖或涼感透氣上衣就好，流汗比較不悶。';
        bottom = '短褲、短裙、寬鬆亞麻褲或薄長褲。';
        outer = '外套 0～1 件：室內不太冷可以不穿；怕曬或冷氣房就搭 1 件薄防曬襯衫。';
        items.push('🕶️ 太陽眼鏡 / 防曬 / 多補水');
    } else if (feelsLike >= 24) {
        top = '不需發熱衣。單穿短袖或薄棉長袖上衣就很舒服。';
        bottom = '牛仔褲、休閒長褲、工裝褲或長裙都可以。';
        outer = '外套 1 件（薄）：薄針織開衫、襯衫或薄風衣，早晚或冷氣房備著。';
    } else if (feelsLike >= 19) {
        top = '通常不需發熱衣（極怕冷可穿薄款）。建議長袖 T-shirt、薄衛衣或薄毛衣。';
        bottom = '長褲為主（牛仔褲、卡其褲、西裝寬褲），穿短裙可搭長襪。';
        outer = '外套 1 件：牛仔外套、大學外套、棒球外套或輕防風夾克。';
    } else if (feelsLike >= 15) {
        top = '建議加 1 件薄發熱衣打底！外面搭大學 T、帽 T 或針織毛衣。';
        bottom = '厚一點的長褲或內刷毛休閒褲，避免腳踝吹風。';
        outer = '外套 1～2 件（推薦洋蔥式）：薄風衣/針織衫＋保暖夾克，或直接穿 1 件有內裡的防風外套。';
        items.push('🧣 怕冷的人可以帶薄圍巾');
    } else if (feelsLike >= 11) {
        top = '強烈建議穿發熱衣！外面搭厚毛衣、刷毛大學 T 或高領上衣。';
        bottom = '厚磅長褲、燈芯絨褲，怕冷可以裡面多穿一件發熱褲。';
        outer = '外套建議 1 件保暖厚外套（輕羽絨服、厚鋪棉外套或羊毛大衣），風大再多加防風層。';
        items.push('🧣 圍巾 / 保暖襪 / 口罩');
    } else {
        top = '必穿發熱衣（可穿加強保暖款）！中層搭厚毛衣或鋪棉衛衣。';
        bottom = '發熱褲＋厚長褲，襪子選厚一點的保暖襪。';
        outer = '建議直接穿長版／厚款羽絨服！寒流或騎車可採「2 件外套法」（刷毛內層＋防風外層）。';
        items.push('🧣 圍巾、毛帽、暖暖包、手套全副武裝');
    }

    if (cityName === '新竹市' || windSpeed >= 20) {
        if (feelsLike >= 19) {
            outer += '（風偏大，優先選防風材質的外套！）';
        } else {
            outer += '（⚠️ 風強建議最外層務必防風，比只穿厚毛衣保暖很多！）';
        }
    }

    const cityTip = getCityTip(cityName);
    if (cityTip) items.push(cityTip);

    if (rainProb >= 60) {
        items.push('☔ 降雨機率高，務必帶傘！建議穿防水鞋或深色褲子。');
    } else if (rainProb >= 30) {
        items.push('🌂 可能會飄雨，包包放一把折疊傘比較安心。');
    } else {
        items.push('✨ 今天不太會下雨，不用特地扛大傘。');
    }

    return {
        top: top,
        bottom: bottom,
        outer: outer,
        item: items.join('\n')
    };
}

function renderWeatherData(label, temp, feels, wind, rainProb, code, isFallback) {
    const meta = getWeatherMeta(code);

    weatherIcon.textContent = meta.icon;
    cityNameEl.textContent = label;
    tempDisplay.textContent = temp + '°C';
    weatherDesc.textContent = meta.text;
    feelsLikeEl.textContent = feels + '°C';
    rainProbEl.textContent = rainProb + '%';
    windSpeedEl.textContent = wind + ' km/h';

    const outfit = buildOutfit(feels, rainProb, wind, label);
    topAdviceEl.textContent = outfit.top;
    bottomAdviceEl.textContent = outfit.bottom;
    outerAdviceEl.textContent = outfit.outer;
    itemAdviceEl.textContent = outfit.item;

    if (isFallback) {
        statusText.textContent = '⚠️ 網路逾時或 API 暫時沒回應，先用預設天氣幫你算穿搭。';
    } else {
        statusText.textContent = '✅ 已更新「' + label + '」即時天氣與穿搭建議！';
    }
}

async function fetchWeather(lat, lon, label) {
    applyCityTheme(label);
    statusText.textContent = '⏳ 正在更新「' + label + '」的即時天氣...';

    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 7000);

    try {
        const url = 'https://api.open-meteo.com/v1/forecast'
            + '?latitude=' + lat
            + '&longitude=' + lon
            + '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m'
            + '&daily=precipitation_probability_max'
            + '&timezone=auto';

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);

        const data = await res.json();
        const current = data.current || {};
        const temp = Math.round(current.temperature_2m ?? 20);
        const feels = Math.round(current.apparent_temperature ?? temp);
        const wind = Math.round(current.wind_speed_10m ?? 10);
        const rainProb = (data.daily && Array.isArray(data.daily.precipitation_probability_max))
            ? (data.daily.precipitation_probability_max[0] ?? 0)
            : 0;
        const code = current.weather_code ?? 2;

        renderWeatherData(label, temp, feels, wind, rainProb, code, false);
    } catch (err) {
        renderWeatherData(label, 20, 18, 22, 30, 2, true);
    } finally {
        clearTimeout(timer);
    }
}

citySelect.addEventListener('change', function () {
    const parts = citySelect.value.split(',');
    const label = citySelect.options[citySelect.selectedIndex].text;
    fetchWeather(parts[0], parts[1], label);
});

checkBtn.addEventListener('click', function () {
    const parts = citySelect.value.split(',');
    const label = citySelect.options[citySelect.selectedIndex].text;
    fetchWeather(parts[0], parts[1], label);
});

gpsBtn.addEventListener('click', function () {
    if (!navigator.geolocation) {
        statusText.textContent = '你的瀏覽器不支援定位，直接選城市查就好！';
        return;
    }
    statusText.textContent = '📍 正在取得你的位置...';
    navigator.geolocation.getCurrentPosition(
        function (pos) {
            fetchWeather(pos.coords.latitude, pos.coords.longitude, '目前位置');
        },
        function () {
            statusText.textContent = '無法取得定位權限，直接用下拉選單選城市吧！';
        }
    );
});

checkBtn.click();