var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.907000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Jhapa_1 = new ol.format.GeoJSON();
var features_Jhapa_1 = format_Jhapa_1.readFeatures(json_Jhapa_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jhapa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jhapa_1.addFeatures(features_Jhapa_1);
var lyr_Jhapa_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jhapa_1, 
                style: style_Jhapa_1,
                popuplayertitle: 'Jhapa',
                interactive: false,
                title: '<img src="styles/legend/Jhapa_1.png" /> Jhapa'
            });
var format_Farms_2 = new ol.format.GeoJSON();
var features_Farms_2 = format_Farms_2.readFeatures(json_Farms_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Farms_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Farms_2.addFeatures(features_Farms_2);
var lyr_Farms_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Farms_2, 
                style: style_Farms_2,
                popuplayertitle: 'Farms',
                interactive: true,
                title: '<img src="styles/legend/Farms_2.png" /> Farms'
            });
var format_rubber_farms_3 = new ol.format.GeoJSON();
var features_rubber_farms_3 = format_rubber_farms_3.readFeatures(json_rubber_farms_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rubber_farms_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rubber_farms_3.addFeatures(features_rubber_farms_3);
var lyr_rubber_farms_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rubber_farms_3, 
                style: style_rubber_farms_3,
                popuplayertitle: 'rubber_farms',
                interactive: true,
                title: '<img src="styles/legend/rubber_farms_3.png" /> rubber_farms'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Jhapa_1.setVisible(true);lyr_Farms_2.setVisible(true);lyr_rubber_farms_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Jhapa_1,lyr_Farms_2,lyr_rubber_farms_3];
lyr_Jhapa_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'fid_1': 'fid_1', 'STATE_CODE': 'STATE_CODE', 'DISTRICT': 'DISTRICT', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'Province': 'Province', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Farms_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'Owner': 'Owner', 'Area_ha': 'Area_ha', });
lyr_rubber_farms_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID': 'ID', 'Owner': 'Owner', 'EASTING': 'EASTING', 'NORTHING': 'NORTHING', 'Area_ha': 'Area_ha', });
lyr_Jhapa_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'fid_1': 'Range', 'STATE_CODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'Province': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Farms_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'Owner': 'TextEdit', 'Area_ha': 'TextEdit', });
lyr_rubber_farms_3.set('fieldImages', {'OBJECTID': '', 'ID': 'Range', 'Owner': 'TextEdit', 'EASTING': 'TextEdit', 'NORTHING': 'TextEdit', 'Area_ha': 'TextEdit', });
lyr_Jhapa_1.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'fid_1': 'inline label - always visible', 'STATE_CODE': 'inline label - always visible', 'DISTRICT': 'inline label - always visible', 'GaPa_NaPa': 'inline label - always visible', 'Type_GN': 'inline label - always visible', 'Province': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_Farms_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'Owner': 'inline label - always visible', 'Area_ha': 'inline label - always visible', });
lyr_rubber_farms_3.set('fieldLabels', {'OBJECTID': 'no label', 'ID': 'inline label - always visible', 'Owner': 'inline label - always visible', 'EASTING': 'inline label - always visible', 'NORTHING': 'inline label - always visible', 'Area_ha': 'inline label - always visible', });
lyr_rubber_farms_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});