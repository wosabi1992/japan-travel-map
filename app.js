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
