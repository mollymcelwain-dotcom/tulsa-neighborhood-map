ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-96.310049, 35.882184, -95.534642, 36.405819]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_NeighborhoodScore_1 = new ol.format.GeoJSON();
var features_NeighborhoodScore_1 = format_NeighborhoodScore_1.readFeatures(json_NeighborhoodScore_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_NeighborhoodScore_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NeighborhoodScore_1.addFeatures(features_NeighborhoodScore_1);
var lyr_NeighborhoodScore_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NeighborhoodScore_1, 
                style: style_NeighborhoodScore_1,
                popuplayertitle: 'Neighborhood Score',
                interactive: true,
    title: 'Neighborhood Score<br />\
    <img src="styles/legend/NeighborhoodScore_1_0.png" /> 0.06 - 1.04<br />\
    <img src="styles/legend/NeighborhoodScore_1_1.png" /> 1.04 - 2.04<br />\
    <img src="styles/legend/NeighborhoodScore_1_2.png" /> 2.04 - 3.02<br />\
    <img src="styles/legend/NeighborhoodScore_1_3.png" /> 3.02 - 4.01<br />\
    <img src="styles/legend/NeighborhoodScore_1_4.png" /> 4.01 - 5<br />' });
var format_SidewalkGaps_2 = new ol.format.GeoJSON();
var features_SidewalkGaps_2 = format_SidewalkGaps_2.readFeatures(json_SidewalkGaps_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SidewalkGaps_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SidewalkGaps_2.addFeatures(features_SidewalkGaps_2);
var lyr_SidewalkGaps_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SidewalkGaps_2, 
                style: style_SidewalkGaps_2,
                popuplayertitle: 'Sidewalk Gaps',
                interactive: false,
                title: '<img src="styles/legend/SidewalkGaps_2.png" /> Sidewalk Gaps'
            });
var format_ExistingSidewalks_3 = new ol.format.GeoJSON();
var features_ExistingSidewalks_3 = format_ExistingSidewalks_3.readFeatures(json_ExistingSidewalks_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ExistingSidewalks_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ExistingSidewalks_3.addFeatures(features_ExistingSidewalks_3);
var lyr_ExistingSidewalks_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ExistingSidewalks_3, 
                style: style_ExistingSidewalks_3,
                popuplayertitle: 'Existing Sidewalks',
                interactive: true,
                title: '<img src="styles/legend/ExistingSidewalks_3.png" /> Existing Sidewalks'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_NeighborhoodScore_1.setVisible(true);lyr_SidewalkGaps_2.setVisible(true);lyr_ExistingSidewalks_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_NeighborhoodScore_1,lyr_SidewalkGaps_2,lyr_ExistingSidewalks_3];
lyr_NeighborhoodScore_1.set('fieldAliases', {'Neighborhood': 'Neighborhood', 'PriorityGroup': 'PriorityGroup', 'Prcnt_Services': 'Prcnt_Services', 'OBJECTID': 'OBJECTID', 'Map_ID': 'Map_ID', 'Overall_Score': 'Overall_Score', 'Land_Use': 'Land_Use', 'Transportation': 'Transportation', 'Economic_Development': 'Economic_Development', 'Parks_and_Recreation': 'Parks_and_Recreation', 'Housing_and_Neighborhoods': 'Housing_and_Neighborhoods', 'Communities': 'Communities', 'Public_Services': 'Public_Services', 'Environment_and_Natural_Resourc': 'Environment_and_Natural_Resourc', 'History_Culture_and_Creativity': 'History_Culture_and_Creativity', 'Population': 'Population', 'Median_Age': 'Median_Age', 'Median_Household_Income': 'Median_Household_Income', 'Total_Housing_Units': 'Total_Housing_Units', 'Single_Family': 'Single_Family', 'Missing_Middle': 'Missing_Middle', 'Multi_Family': 'Multi_Family', 'Less_than_HS': 'Less_than_HS', 'High_School_Diploma_GED': 'High_School_Diploma_GED', 'Some_College': 'Some_College', 'Associates': 'Associates', 'Bachelors': 'Bachelors', 'Graduate_Degree': 'Graduate_Degree', 'Prcnt_Blue_Collar': 'Prcnt_Blue_Collar', 'Prcnt_White_Collar': 'Prcnt_White_Collar', 'White': 'White', 'Black': 'Black', 'Asian_PI': 'Asian_PI', 'Indian': 'Indian', 'Other': 'Other', 'Two_Races': 'Two_Races', 'Hispanic': 'Hispanic', 'Total_HHs': 'Total_HHs', 'People_per_HH': 'People_per_HH', 'Area_Sq_Miles': 'Area_Sq_Miles', 'Pop_Density': 'Pop_Density', 'Shape__Area': 'Shape__Area', 'Shape__Length': 'Shape__Length', });
lyr_SidewalkGaps_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FEDIRP': 'FEDIRP', 'FENAME': 'FENAME', 'FETYPE': 'FETYPE', 'FEDIRS': 'FEDIRS', 'FEATURE_TYPE': 'FEATURE_TYPE', 'INST_NUM': 'INST_NUM', 'STHY_NUM': 'STHY_NUM', 'USHY_NUM': 'USHY_NUM', 'COUNTY': 'COUNTY', 'MSA': 'MSA', 'INCOG': 'INCOG', 'TMA': 'TMA', 'Street_Name': 'Street_Name', 'Alt_Name': 'Alt_Name', 'ALT_NAME2': 'ALT_NAME2', 'Road_Classification': 'Road_Classification', 'SPEED': 'SPEED', 'ADT': 'ADT', 'NUM_LANES': 'NUM_LANES', 'LANE_WIDTH': 'LANE_WIDTH', 'ROAD_WIDTH': 'ROAD_WIDTH', 'DIRECTION': 'DIRECTION', 'MEDIAN': 'MEDIAN', 'ON_ST_PARK': 'ON_ST_PARK', 'On_Transit_Rte': 'On_Transit_Rte', 'Within_Half_Mile_of_School': 'Within_Half_Mile_of_School', 'Shape_Length_1': 'Shape_Length_1', 'ADT_Priority_Score': 'ADT_Priority_Score', 'Zero_Car_10_Percent_Plus': 'Zero_Car_10_Percent_Plus', 'Transit_Priority_Score': 'Transit_Priority_Score', 'School_Priority_Score': 'School_Priority_Score', 'Jurisdiction': 'Jurisdiction', 'Tulsa': 'Tulsa', 'FID_SW_Prioritization_Step_22': 'FID_SW_Prioritization_Step_22', 'COT_Complaints': 'COT_Complaints', 'Avg_MEAN_PAS_Weighted': 'Avg_MEAN_PAS_Weighted', 'Max_MAX_PAS_Weighted': 'Max_MAX_PAS_Weighted', 'Schools_within_Half_Mile': 'Schools_within_Half_Mile', 'Parks_within_Half_Mile': 'Parks_within_Half_Mile', 'Grocery_Stores_Within_Half_Mile': 'Grocery_Stores_Within_Half_Mile', 'Med_Fac_within_Half_Mile': 'Med_Fac_within_Half_Mile', 'Transit_Stop_within_Half_Mile': 'Transit_Stop_within_Half_Mile', 'TDGID': 'TDGID', 'Avg_Building_Blocks_Score': 'Avg_Building_Blocks_Score', 'ID': 'ID', 'Location': 'Location', 'Prioritization_Score': 'Prioritization_Score', 'Prioritization_Rank': 'Prioritization_Rank', 'Jurisdiction_Code': 'Jurisdiction_Code', 'SW_PROJ_NUM': 'SW_PROJ_NUM', 'COT_Priority_Score': 'COT_Priority_Score', 'COT_Priority_Rank': 'COT_Priority_Rank', 'Status': 'Status', 'Join_ID': 'Join_ID', 'GlobalID': 'GlobalID', 'created_user': 'created_user', 'created_date': 'created_date', 'last_edited_user': 'last_edited_user', 'last_edited_date': 'last_edited_date', 'Shape_Length': 'Shape_Length', });
lyr_ExistingSidewalks_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'St_Name': 'St_Name', 'St_Name_Alt': 'St_Name_Alt', 'Frm_Street': 'Frm_Street', 'Frm_St_Alt': 'Frm_St_Alt', 'To_Street': 'To_Street', 'To_St_Alt': 'To_St_Alt', 'Side': 'Side', 'Length_Ft': 'Length_Ft', 'Juris': 'Juris', 'Arterial': 'Arterial', 'County': 'County', 'GlobalID': 'GlobalID', 'created_user': 'created_user', 'created_date': 'created_date', 'last_edited_user': 'last_edited_user', 'last_edited_date': 'last_edited_date', 'Shape_Length': 'Shape_Length', });
lyr_NeighborhoodScore_1.set('fieldImages', {'Neighborhood': 'TextEdit', 'PriorityGroup': 'Hidden', 'Prcnt_Services': 'Hidden', 'OBJECTID': 'Hidden', 'Map_ID': 'Hidden', 'Overall_Score': 'TextEdit', 'Land_Use': 'Hidden', 'Transportation': 'Hidden', 'Economic_Development': 'Hidden', 'Parks_and_Recreation': 'Hidden', 'Housing_and_Neighborhoods': 'Hidden', 'Communities': 'Hidden', 'Public_Services': 'Hidden', 'Environment_and_Natural_Resourc': 'Hidden', 'History_Culture_and_Creativity': 'Hidden', 'Population': 'Hidden', 'Median_Age': 'Hidden', 'Median_Household_Income': 'Hidden', 'Total_Housing_Units': 'Hidden', 'Single_Family': 'Hidden', 'Missing_Middle': 'Hidden', 'Multi_Family': 'Hidden', 'Less_than_HS': 'Hidden', 'High_School_Diploma_GED': 'Hidden', 'Some_College': 'Hidden', 'Associates': 'Hidden', 'Bachelors': 'Hidden', 'Graduate_Degree': 'Hidden', 'Prcnt_Blue_Collar': 'Hidden', 'Prcnt_White_Collar': 'Hidden', 'White': 'Hidden', 'Black': 'Hidden', 'Asian_PI': 'Hidden', 'Indian': 'Hidden', 'Other': 'Hidden', 'Two_Races': 'Hidden', 'Hispanic': 'Hidden', 'Total_HHs': 'JsonEdit', 'People_per_HH': 'Hidden', 'Area_Sq_Miles': 'Hidden', 'Pop_Density': 'Hidden', 'Shape__Area': 'Hidden', 'Shape__Length': 'Hidden', });
lyr_SidewalkGaps_2.set('fieldImages', {'OBJECTID': 'Range', 'FEDIRP': 'TextEdit', 'FENAME': 'TextEdit', 'FETYPE': 'TextEdit', 'FEDIRS': 'TextEdit', 'FEATURE_TYPE': 'TextEdit', 'INST_NUM': 'TextEdit', 'STHY_NUM': 'TextEdit', 'USHY_NUM': 'TextEdit', 'COUNTY': 'TextEdit', 'MSA': 'TextEdit', 'INCOG': 'TextEdit', 'TMA': 'TextEdit', 'Street_Name': 'TextEdit', 'Alt_Name': 'TextEdit', 'ALT_NAME2': 'TextEdit', 'Road_Classification': 'TextEdit', 'SPEED': 'Range', 'ADT': 'Range', 'NUM_LANES': 'Range', 'LANE_WIDTH': 'Range', 'ROAD_WIDTH': 'Range', 'DIRECTION': 'TextEdit', 'MEDIAN': 'TextEdit', 'ON_ST_PARK': 'TextEdit', 'On_Transit_Rte': 'TextEdit', 'Within_Half_Mile_of_School': 'TextEdit', 'Shape_Length_1': 'TextEdit', 'ADT_Priority_Score': 'Range', 'Zero_Car_10_Percent_Plus': 'Range', 'Transit_Priority_Score': 'Range', 'School_Priority_Score': 'Range', 'Jurisdiction': 'TextEdit', 'Tulsa': 'TextEdit', 'FID_SW_Prioritization_Step_22': 'Range', 'COT_Complaints': 'Range', 'Avg_MEAN_PAS_Weighted': 'TextEdit', 'Max_MAX_PAS_Weighted': 'Range', 'Schools_within_Half_Mile': 'Range', 'Parks_within_Half_Mile': 'Range', 'Grocery_Stores_Within_Half_Mile': 'Range', 'Med_Fac_within_Half_Mile': 'TextEdit', 'Transit_Stop_within_Half_Mile': 'Range', 'TDGID': 'Range', 'Avg_Building_Blocks_Score': 'TextEdit', 'ID': 'Range', 'Location': 'TextEdit', 'Prioritization_Score': 'TextEdit', 'Prioritization_Rank': 'Range', 'Jurisdiction_Code': 'TextEdit', 'SW_PROJ_NUM': 'TextEdit', 'COT_Priority_Score': 'TextEdit', 'COT_Priority_Rank': 'Range', 'Status': 'TextEdit', 'Join_ID': 'TextEdit', 'GlobalID': 'TextEdit', 'created_user': 'TextEdit', 'created_date': 'TextEdit', 'last_edited_user': 'TextEdit', 'last_edited_date': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_ExistingSidewalks_3.set('fieldImages', {'OBJECTID': 'Hidden', 'St_Name': 'Hidden', 'St_Name_Alt': 'Hidden', 'Frm_Street': 'Hidden', 'Frm_St_Alt': 'TextEdit', 'To_Street': 'Hidden', 'To_St_Alt': 'Hidden', 'Side': 'Hidden', 'Length_Ft': 'Hidden', 'Juris': 'Hidden', 'Arterial': 'Hidden', 'County': 'Hidden', 'GlobalID': 'Hidden', 'created_user': 'Hidden', 'created_date': 'Hidden', 'last_edited_user': 'Hidden', 'last_edited_date': 'Hidden', 'Shape_Length': 'Hidden', });
lyr_NeighborhoodScore_1.set('fieldLabels', {'Neighborhood': 'inline label - visible with data', 'Overall_Score': 'inline label - visible with data', 'Total_HHs': 'inline label - visible with data', });
lyr_SidewalkGaps_2.set('fieldLabels', {'OBJECTID': 'no label', 'FEDIRP': 'no label', 'FENAME': 'no label', 'FETYPE': 'no label', 'FEDIRS': 'no label', 'FEATURE_TYPE': 'no label', 'INST_NUM': 'no label', 'STHY_NUM': 'no label', 'USHY_NUM': 'no label', 'COUNTY': 'no label', 'MSA': 'no label', 'INCOG': 'no label', 'TMA': 'no label', 'Street_Name': 'no label', 'Alt_Name': 'no label', 'ALT_NAME2': 'no label', 'Road_Classification': 'no label', 'SPEED': 'no label', 'ADT': 'no label', 'NUM_LANES': 'no label', 'LANE_WIDTH': 'no label', 'ROAD_WIDTH': 'no label', 'DIRECTION': 'no label', 'MEDIAN': 'no label', 'ON_ST_PARK': 'no label', 'On_Transit_Rte': 'no label', 'Within_Half_Mile_of_School': 'no label', 'Shape_Length_1': 'no label', 'ADT_Priority_Score': 'no label', 'Zero_Car_10_Percent_Plus': 'no label', 'Transit_Priority_Score': 'no label', 'School_Priority_Score': 'no label', 'Jurisdiction': 'no label', 'Tulsa': 'no label', 'FID_SW_Prioritization_Step_22': 'no label', 'COT_Complaints': 'no label', 'Avg_MEAN_PAS_Weighted': 'no label', 'Max_MAX_PAS_Weighted': 'no label', 'Schools_within_Half_Mile': 'no label', 'Parks_within_Half_Mile': 'no label', 'Grocery_Stores_Within_Half_Mile': 'no label', 'Med_Fac_within_Half_Mile': 'no label', 'Transit_Stop_within_Half_Mile': 'no label', 'TDGID': 'no label', 'Avg_Building_Blocks_Score': 'no label', 'ID': 'no label', 'Location': 'no label', 'Prioritization_Score': 'no label', 'Prioritization_Rank': 'no label', 'Jurisdiction_Code': 'no label', 'SW_PROJ_NUM': 'no label', 'COT_Priority_Score': 'no label', 'COT_Priority_Rank': 'no label', 'Status': 'no label', 'Join_ID': 'no label', 'GlobalID': 'no label', 'created_user': 'no label', 'created_date': 'no label', 'last_edited_user': 'no label', 'last_edited_date': 'no label', 'Shape_Length': 'no label', });
lyr_ExistingSidewalks_3.set('fieldLabels', {'Frm_St_Alt': 'hidden field', });
lyr_ExistingSidewalks_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});