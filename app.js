// 行程数据
const itinerary = [
    { date: '2.13', content: '上海飞大阪', location: '大阪', lat: 34.6937, lng: 135.5023 },
    { date: '2.14', content: '大阪飞秋田空港，宿横手', location: '横手', lat: 40.3042, lng: 140.4783 },
    { date: '2.15', content: '游玩森吉山、角馆，宿盛冈', location: '盛冈', lat: 39.7036, lng: 141.1527 },
    { date: '2.16', content: '游玩小岩井农场，宿花卷', location: '花卷', lat: 39.2392, lng: 141.1114 },
    { date: '2.17', content: '宿花卷', location: '花卷', lat: 39.2392, lng: 141.1114 },
    { date: '2.18', content: '花卷到仙台', location: '仙台', lat: 38.2688, lng: 140.8721 },
    { date: '2.19', content: '宿仙台', location: '仙台', lat: 38.2688, lng: 140.8721 },
    { date: '2.20', content: '仙台到作并，宿作并', location: '作并', lat: 37.8867, lng: 140.0733 },
    { date: '2.21', content: '游玩山寺、山形，宿天童', location: '天童', lat: 38.4500, lng: 140.3900 },
    { date: '2.22', content: '到东京', location: '东京', lat: 35.6762, lng: 139.6503 },
    { date: '2.23', content: '宿东京', location: '东京', lat: 35.6762, lng: 139.6503 },
    { date: '2.24', content: '东京回上海', location: '东京', lat: 35.6762, lng: 139.6503 }
];

// 东北五县冬季旅游地点数据
const touristSpots = [
    // 青森県
    {
        name: '八甲田山',
        prefecture: '青森県',
        lat: 40.7167,
        lng: 140.7167,
        description: '八甲田山以冬季的树冰和滑雪而闻名，是日本东北地区最受欢迎的冬季旅游胜地之一。',
        winterHighlights: '树冰观赏、滑雪、雪鞋徒步',
        rating: '★★★★★'
    },
    {
        name: '十和田湖',
        prefecture: '青森県',
        lat: 40.5833,
        lng: 141.2833,
        description: '十和田湖是日本最美丽的高山湖泊之一，冬季湖面结冰，周围被白雪覆盖，景色如画。',
        winterHighlights: '冬季湖面、雪景摄影、温泉',
        rating: '★★★★☆'
    },
    // 岩手県
    {
        name: '八幡平',
        prefecture: '岩手県',
        lat: 39.7667,
        lng: 140.8333,
        description: '八幡平是一个广阔的高原，冬季被厚厚的积雪覆盖，是滑雪和欣赏雪景的绝佳去处。',
        winterHighlights: '滑雪、雪上摩托、雪景散步',
        rating: '★★★★★'
    },
    {
        name: '宫古海岸',
        prefecture: '岩手県',
        lat: 39.4167,
        lng: 141.8500,
        description: '宫古海岸以其壮观的海岸线和冬季的海冰景观而闻名，是摄影爱好者的天堂。',
        winterHighlights: '海冰观赏、海岸线散步、日出',
        rating: '★★★★☆'
    },
    // 宫城県
    {
        name: '藏王树冰',
        prefecture: '宫城県',
        lat: 38.2333,
        lng: 140.3833,
        description: '藏王树冰是世界罕见的自然奇观，冬季树木被冰覆盖，形成独特的"雪怪"景观。',
        winterHighlights: '树冰观赏、缆车、夜间点灯',
        rating: '★★★★★'
    },
    {
        name: '松岛',
        prefecture: '宫城県',
        lat: 38.4333,
        lng: 141.2000,
        description: '松岛是日本三景之一，冬季的岛屿被白雪覆盖，与蓝色的海水形成鲜明对比。',
        winterHighlights: '海湾游船、雪景寺庙、海鲜美食',
        rating: '★★★★★'
    },
    // 秋田県
    {
        name: '田泽湖',
        prefecture: '秋田県',
        lat: 39.7667,
        lng: 140.5500,
        description: '田泽湖是日本最深的湖泊，冬季湖面结冰，周围的雪景非常美丽。',
        winterHighlights: '冬季湖面、雪上活动、温泉',
        rating: '★★★★☆'
    },
    {
        name: '角馆',
        prefecture: '秋田県',
        lat: 39.7167,
        lng: 140.4833,
        description: '角馆以其保存完好的武士住宅和冬季的雪景而闻名，被称为"东北小京都"。',
        winterHighlights: '雪景武士街、灯笼祭、传统美食',
        rating: '★★★★★'
    },
    // 山形県
    {
        name: '藏王温泉',
        prefecture: '山形県',
        lat: 38.2333,
        lng: 140.3833,
        description: '藏王温泉是日本著名的温泉胜地，冬季可以一边泡温泉一边欣赏树冰景观。',
        winterHighlights: '温泉泡汤、树冰观赏、滑雪',
        rating: '★★★★★'
    },
    {
        name: '银山温泉',
        prefecture: '山形県',
        lat: 38.6000,
        lng: 140.3333,
        description: '银山温泉以其复古的木质旅馆和冬季的雪景而闻名，仿佛置身于童话世界。',
        winterHighlights: '雪景温泉街、夜间点灯、传统旅馆',
        rating: '★★★★★'
    }
];

// 初始化地图
const map = L.map('map', {
    center: [37.6, 138.8],
    zoom: 6,
    minZoom: 5,
    maxZoom: 12
});

// 添加地图图层
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// 添加日本都府道县边界
fetch('japan.geojson')
    .then(response => response.json())
    .then(data => {
        L.geoJSON(data, {
            style: function(feature) {
                return {
                    fillColor: '#8bc34a',
                    weight: 2,
                    opacity: 1,
                    color: 'white',
                    dashArray: '3',
                    fillOpacity: 0.3
                };
            },
            onEachFeature: function(feature, layer) {
                layer.bindPopup(`<b>${feature.properties.name}</b>`);
                layer.on({ 
                    mouseover: function(e) {
                        e.target.setStyle({ fillOpacity: 0.7 });
                    },
                    mouseout: function(e) {
                        e.target.setStyle({ fillOpacity: 0.3 });
                    }
                });
            }
        }).addTo(map);
    });

// 创建行程标记点和路线
const routePoints = [];
const markers = [];

// 为每个行程地点创建标记
itinerary.forEach((item, index) => {
    const point = [item.lat, item.lng];
    routePoints.push(point);
    
    // 创建自定义标记
    const markerIcon = L.divIcon({
        className: 'marker-icon',
        html: `<div style="background-color: #4CAF50; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">${index + 1}</div>`,
        iconSize: [30, 30]
    });
    
    const marker = L.marker(point, { icon: markerIcon })
        .bindPopup(`<h3>${item.date}</h3><p>${item.content}</p><p>地点: ${item.location}</p>`)
        .addTo(map);
    
    markers.push(marker);
});

// 绘制行程路线
if (routePoints.length > 1) {
    const polyline = L.polyline(routePoints, {
        color: '#FF5722',
        weight: 3,
        opacity: 0.7,
        lineCap: 'round',
        lineJoin: 'round'
    }).addTo(map);
    
    // 添加路线交互
    polyline.bindPopup('旅行路线');
    polyline.on({
        mouseover: function(e) {
            e.target.setStyle({ weight: 5 });
        },
        mouseout: function(e) {
            e.target.setStyle({ weight: 3 });
        }
    });
}

// 生成行程列表
const itineraryList = document.getElementById('itinerary-list');
itinerary.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'itinerary-item';
    div.innerHTML = `
        <div class="itinerary-date">${item.date}</div>
        <div class="itinerary-content">${item.content}</div>
    `;
    
    // 点击行程项时，地图定位到对应的标记点
    div.addEventListener('click', () => {
        map.setView([item.lat, item.lng], 10);
        markers[index].openPopup();
    });
    
    itineraryList.appendChild(div);
});

// 为每个旅游地点创建标记
touristSpots.forEach((spot, index) => {
    // 创建自定义标记
    const spotIcon = L.divIcon({
        className: 'spot-marker-icon',
        html: `<div style="background-color: #FF9800; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">${index + 1}</div>`,
        iconSize: [28, 28]
    });
    
    // 创建标记并添加到地图
    const marker = L.marker([spot.lat, spot.lng], { icon: spotIcon })
        .bindPopup(`
            <div class="spot-popup">
                <h3>${spot.name}</h3>
                <p><strong>都道府县:</strong> ${spot.prefecture}</p>
                <p><strong>评分:</strong> ${spot.rating}</p>
                <p><strong>介绍:</strong> ${spot.description}</p>
                <p><strong>冬季亮点:</strong> ${spot.winterHighlights}</p>
            </div>
        `)
        .addTo(map);
});

// 添加缩放控件
L.control.zoom({
    position: 'topright'
}).addTo(map);

// 添加比例尺控件
L.control.scale({
    position: 'bottomleft',
    metric: true,
    imperial: false
}).addTo(map);
