/* Revora Geography question bank — Years 7–11 (England-style KS3 and GCSE). */
(function () {
  "use strict";
  const RB = window.RevoraBank;

  RB.registerSubject({
    id: "geography",
    name: "Geography",
    tagline: "Planet, places and how they connect.",
    icon: "geography",
    theme: "mint",
    blurb: "Make sense of landscapes, people and a changing world.",
    topics: [
      /* ───────────────────────── YEAR 7 ───────────────────────── */
      {
        id: "map-skills-uk",
        year: 7,
        name: "Map skills & the UK",
        unit: "Geographical skills",
        blurb: "Read maps like a pro, from grid references to the shape of the UK.",
        gen: "geo-grid-scale",
        facts: [
          ["Cartography", "The art and science of making maps"],
          ["Grid reference", "A set of numbers used to pinpoint a location on an Ordnance Survey map"],
          ["Scale", "The link between a distance on a map and the real distance on the ground"],
          ["Contour line", "A line on a map joining places of equal height above sea level"],
          ["Relief", "The difference in height and shape of the land"],
          ["Spot height", "A map symbol showing the exact height of one point in metres"],
          ["Compass rose", "A diagram showing the cardinal and intercardinal directions"],
          ["Map key", "The box that explains what colours and symbols on a map mean"],
          ["Latitude", "The distance north or south of the Equator, measured in degrees"],
          ["Longitude", "The distance east or west of the Prime Meridian, measured in degrees"],
          ["Ordnance Survey", "The national mapping agency for Great Britain"],
          ["United Kingdom", "The country made up of England, Scotland, Wales and Northern Ireland"],
          ["British Isles", "The island group containing Great Britain, Ireland and many smaller islands"],
          ["Ben Nevis", "The highest mountain in the United Kingdom, located in Scotland"]
        ],
        extras: [
          ["On a four-figure grid reference, which number do you read first?", "The easting along the bottom of the map", ["The northing up the side of the map", "The contour height", "The scale ratio"], "Grid references are read along the corridor, then up the stairs: eastings first, then northings.", "foundation"],
          ["A map has a scale of 1:50,000. What does 1 cm on the map represent on the ground?", "500 m", ["50 m", "5 km", "1 km"], "1:50,000 means 1 cm represents 50,000 cm, which is 500 m or 0.5 km.", "core"],
          ["What does it mean when contour lines are very close together?", "The land is very steep", ["The land is very flat", "The area is below sea level", "There is a river at the top"], "Close contours show a large height change over a short distance, so the slope is steep.", "foundation"],
          ["Which statement correctly describes the difference between the United Kingdom and Great Britain?", "The UK includes Northern Ireland; Great Britain does not", ["Great Britain includes the Republic of Ireland; the UK does not", "The UK is an island; Great Britain is a continent", "They are two names for exactly the same area"], "Great Britain is the island of England, Scotland and Wales. The United Kingdom also includes Northern Ireland.", "core"],
          ["What is the longest river in the United Kingdom?", "The River Severn", ["The River Thames", "The River Trent", "The River Clyde"], "The Severn, at about 354 km, is the longest river in the UK. The Thames is the longest river entirely in England.", "foundation"],
          ["On an Ordnance Survey map, what is normally shown in blue?", "Water features such as rivers and lakes", ["Woodland and forests", "Built-up urban areas", "Roads and footpaths"], "Blue is the standard OS colour for water. Green usually shows vegetation, and orange or red is used for roads.", "foundation"],
          ["A walker measures 6 cm between two points on a 1:25,000 map. How far is that on the ground?", "1.5 km", ["150 m", "6 km", "15 km"], "At 1:25,000, 1 cm represents 250 m. So 6 × 250 m = 1,500 m = 1.5 km.", "stretch"],
          ["What is the main purpose of latitude and longitude?", "To give an exact position anywhere on Earth", ["To measure temperature across a country", "To show the height of mountains", "To compare the size of two maps"], "Latitude and longitude form a global coordinate grid measured in degrees.", "core"]
        ]
      },
      {
        id: "weather-climate",
        year: 7,
        name: "Weather & climate",
        unit: "Physical geography",
        blurb: "Discover why UK weather changes and how to read climate data.",
        gen: "geo-weather-stats",
        facts: [
          ["Weather", "The day-to-day state of the atmosphere, including sunshine, rain and wind"],
          ["Climate", "The average weather conditions of a place over about 30 years"],
          ["Atmosphere", "The layer of gases surrounding the Earth"],
          ["Precipitation", "Water that falls from clouds to the ground as rain, snow, sleet or hail"],
          ["Evaporation", "The change of water from a liquid into a gas"],
          ["Condensation", "The change of water vapour into liquid water as air cools"],
          ["Air mass", "A large body of air with similar temperature and moisture characteristics"],
          ["Depression", "A low-pressure weather system where rising warm air often brings rain and wind"],
          ["Anticyclone", "A high-pressure system with sinking air that usually brings calm, clear weather"],
          ["Isobar", "A line on a weather map joining places of equal air pressure"],
          ["Prevailing wind", "The direction from which wind most frequently blows in a place"],
          ["Relief rainfall", "Rain formed when moist air is forced to rise over hills or mountains"],
          ["Convectional rainfall", "Rain formed when the Sun heats the ground and warm air rises and cools"],
          ["Frontal rainfall", "Rain formed where a warm air mass meets a cold air mass and rises over it"],
          ["Maritime climate", "A climate influenced by the sea, with mild winters and cool summers"]
        ],
        extras: [
          ["Why is the west coast of the UK generally wetter than the east?", "Prevailing south-westerly winds bring moist air that rises over western hills", ["The west is closer to the Sahara", "Cold currents stop rain forming in the east", "The east lies at a higher latitude than the west"], "Moist Atlantic air hits western uplands and rises, cooling to form relief rain. The east often lies in the rain shadow.", "core"],
          ["What instrument is used to measure air temperature?", "Thermometer", ["Barometer", "Rain gauge", "Anemometer"], "A thermometer measures temperature, a barometer measures air pressure and an anemometer measures wind speed.", "foundation"],
          ["What does a line of closely spaced isobars on a weather chart suggest?", "Strong winds", ["Very calm weather", "No clouds at all", "High temperatures"], "Closely spaced isobars mean a large pressure difference over a short distance, so winds are strong.", "stretch"],
          ["Which type of rainfall is most common in the UK when Atlantic weather fronts cross the country?", "Frontal rainfall", ["Relief rainfall only", "Convectional rainfall only", "Orographic drought"], "Most UK rain comes from fronts along depressions, although relief rain is important on western hills.", "core"],
          ["In a climate graph, what does each bar usually represent?", "Average monthly rainfall", ["Average monthly temperature", "Wind direction", "Hours of darkness"], "Climate graphs use bars for precipitation and a line graph for temperature.", "foundation"],
          ["Why does an anticyclone usually bring dry weather?", "Sinking air warms and stops clouds forming", ["Rising air cools and forms thick cloud", "It pulls in moist air from the Atlantic", "It makes the Sun move lower in the sky"], "In a high-pressure system air sinks. Sinking air warms, so condensation and cloud formation are limited.", "core"],
          ["Which statement best explains why the UK has a mild climate for its latitude?", "The North Atlantic Drift brings warm water and prevailing winds from the Atlantic", ["The Sahara sends hot dry winds all year", "The UK lies on the Equator", "High mountains block all cold air from the north"], "Warm ocean currents and south-westerly winds keep UK winters milder than places at similar latitudes.", "stretch"],
          ["What does a rain gauge measure?", "The depth of rainfall over a set period", ["The speed of the wind", "The percentage of humidity in the air", "The air pressure at ground level"], "Rain gauges collect rain and measure its depth, usually in millimetres.", "foundation"]
        ]
      },
      {
        id: "rivers-flooding",
        year: 7,
        name: "Rivers & flooding",
        unit: "Physical geography",
        blurb: "Follow rivers from source to sea and learn why floods happen.",
        gen: "geo-river-maths",
        facts: [
          ["Source", "The starting point of a river, usually in an upland area"],
          ["Mouth", "The place where a river flows into the sea or a lake"],
          ["Tributary", "A smaller river or stream that joins a larger river"],
          ["Confluence", "The point where two rivers or streams meet"],
          ["Drainage basin", "The area of land drained by a river and all its tributaries"],
          ["Watershed", "The high ground that separates one drainage basin from another"],
          ["Hydraulic action", "The force of flowing water compressing air in cracks and wearing away the bed and banks"],
          ["Abrasion", "The grinding of a river bed and banks by material carried in the water"],
          ["Attrition", "The wearing down of stones as they collide with each other in a river"],
          ["Solution", "The dissolving of soluble rocks such as limestone by river water"],
          ["Traction", "The rolling and sliding of large stones along a river bed"],
          ["Saltation", "The bouncing of small pebbles along a river bed"],
          ["Suspension", "The carrying of fine sediment such as silt within the water"],
          ["Deposition", "The dropping of sediment when a river loses energy and slows down"],
          ["Meander", "A large bend in a river formed by erosion on the outside and deposition on the inside"],
          ["Oxbow lake", "The crescent-shaped water body left when a meander is cut off from the river"],
          ["Levee", "A raised bank beside a river channel that helps hold floodwater back"],
          ["Floodplain", "The wide, flat land beside a river that may be covered in floodwater"],
          ["Estuary", "The tidal mouth of a river where fresh water mixes with sea water"]
        ],
        extras: [
          ["Which process moves a river's load by bouncing small pebbles along its bed?", "Saltation", ["Traction", "Suspension", "Solution"], "Saltation is the bouncing of small pebbles. Traction rolls larger stones, and suspension carries fine particles.", "foundation"],
          ["Why do waterfalls often form where a layer of hard rock lies above soft rock?", "Soft rock is eroded faster, leaving an overhang of hard rock that collapses", ["Hard rock dissolves quickly in pure water", "The river flows uphill over the hard rock", "Soft rock attracts more rainfall than hard rock"], "The less resistant rock is undercut. The unsupported hard cap rock collapses, and the waterfall retreats upstream.", "core"],
          ["Which set of factors would make a river flood most likely?", "Heavy rain on steep, impermeable ground with little vegetation", ["Light drizzle on flat, sandy ground with thick forest", "Snow melting slowly across a wide floodplain", "Steady rain on permeable chalk with many reservoirs"], "Steep slopes speed water to the river, impermeable rock stops infiltration and sparse vegetation reduces interception.", "core"],
          ["What is the main purpose of a flood relief channel?", "To carry extra water around a town during high flows", ["To store drinking water for summer", "To make the river flow faster through the town centre", "To stop all rain from entering the drainage basin"], "A relief channel gives floodwater an alternative route, lowering discharge through the built-up area.", "foundation"],
          ["A hydrograph shows a short lag time between peak rainfall and peak discharge. What does this suggest?", "The basin responds quickly to rainfall and may flood fast", ["The river basin is very large and flat", "The rain soaked into permeable rock slowly", "There is no surface runoff in the basin"], "A short lag time means water reaches the river quickly, which raises flood risk.", "stretch"],
          ["Why is afforestation often seen as a soft engineering flood management method?", "Trees intercept rain and their roots help water infiltrate the soil", ["Trees straighten the river channel", "Trees stop rivers from meandering", "Trees remove the need for flood warnings"], "Woodland slows runoff and increases infiltration, reducing peak discharge naturally.", "core"],
          ["Where does an oxbow lake form?", "On a floodplain when a meander neck is breached and the loop is abandoned", ["On a steep hillside where a waterfall retreats", "At the source of a river in an upland valley", "Where a river enters the sea and drops its load"], "Erosion narrows the meander neck until the river cuts through. Deposition then seals off the old loop.", "core"],
          ["Which statement about the River Tees is correct?", "It has a famous waterfall, High Force, in its upper course", ["It is the longest river in the United Kingdom", "It flows south into the English Channel", "It has no meanders along its course"], "High Force is on the upper River Tees. The Severn is the UK's longest river, and the Tees flows east to the North Sea.", "stretch"]
        ]
      },
      {
        id: "coasts-glaciation",
        year: 7,
        name: "Coasts & glaciation",
        unit: "Physical geography",
        blurb: "Explore waves, cliffs, spits and the icy power of glaciers.",
        gen: "geo-coasts-maths",
        facts: [
          ["Fetch", "The distance of open sea over which wind blows to create waves"],
          ["Constructive wave", "A low-frequency wave with a strong swash and weak backwash that builds a beach"],
          ["Destructive wave", "A high-frequency wave with a weak swash and strong backwash that removes beach material"],
          ["Swash", "The forward movement of water up a beach after a wave breaks"],
          ["Backwash", "The return movement of water down a beach under gravity"],
          ["Longshore drift", "The zig-zag movement of sediment along a coast by swash and backwash"],
          ["Hydraulic action", "The force of waves compressing air in cracks and breaking rock apart"],
          ["Abrasion", "The grinding of rocks against a cliff face by waves carrying sediment"],
          ["Attrition", "The wearing down of beach pebbles as they collide in the surf"],
          ["Solution", "The dissolving of soluble rocks such as limestone by acidic sea water"],
          ["Headland", "A resistant piece of land that projects into the sea"],
          ["Bay", "A curved inlet formed where waves erode softer rock"],
          ["Wave-cut platform", "The flat rocky shelf left at the base of a cliff as it retreats"],
          ["Stack", "An isolated pillar of rock left standing in the sea after an arch collapses"],
          ["Spit", "A ridge of sand or shingle extending from the shore into a bay"],
          ["Corrie", "A bowl-shaped hollow on a mountainside where a glacier begins"],
          ["Arête", "A narrow, sharp ridge of rock between two glacial valleys"],
          ["Pyramidal peak", "A sharp mountain peak formed where three or more corries erode backwards"],
          ["Moraine", "Rock and soil deposited by a glacier"],
          ["Drumlin", "A smooth, egg-shaped hill made of glacial till"],
          ["U-shaped valley", "A steep-sided, flat-bottomed valley carved by a glacier"]
        ],
        extras: [
          ["Which sequence correctly shows the formation of a stack from a headland?", "Crack → cave → arch → stack", ["Arch → cave → stack → crack", "Stack → arch → cave → crack", "Cave → stack → arch → crack"], "Waves exploit a crack, enlarge it into a cave, cut through to form an arch, and the arch's roof collapses to leave a stack.", "foundation"],
          ["What is the main difference between a constructive and a destructive wave?", "Constructive waves have a stronger swash than backwash; destructive waves have a stronger backwash", ["Constructive waves are always taller than destructive waves", "Destructive waves only occur on calm days", "Constructive waves move sediment away from the beach"], "The balance of swash and backwash controls whether material is added to or removed from the beach.", "core"],
          ["How does a spit form?", "Longshore drift carries sediment along the coast and deposits it where the coastline changes direction", ["A glacier deposits till across a valley mouth", "Waves erode a headland into an isolated pillar", "A river deposits sand in the middle of its channel"], "When the coast bends, longshore drift continues in the original direction and deposits sediment in sheltered water, building a ridge.", "core"],
          ["Which feature is matched correctly to its glacial formation?", "Corrie — a bowl-shaped hollow eroded by a small glacier", ["Drumlin — a sharp ridge between two valleys", "Arête — a ridge of sand deposited by longshore drift", "Moraine — a flat rocky shelf cut by waves"], "A corrie is a hollow carved by a glacier. Arêtes are sharp ridges, drumlins are egg-shaped hills of till, and moraine is unsorted glacial deposit.", "stretch"],
          ["What happens to a V-shaped river valley when a glacier occupies it?", "It is widened and deepened into a U-shaped valley with steep sides and a flat floor", ["It becomes a narrow gorge with interlocking spurs", "It fills with wind-blown sand to form a spit", "It changes into a corrie with a tarn at the top"], "A glacier erodes the valley sides and floor by abrasion and plucking, producing a steep-sided, flat-bottomed trough.", "core"],
          ["Which human activity can increase coastal erosion at Holderness?", "Building groynes that trap sediment and starve beaches further along the coast", ["Replanting dune grass on the beach", "Adding beach nourishment along the whole coast", "Building offshore reefs to absorb wave energy"], "Groynes trap sediment on their updrift side, so less material reaches beaches downdrift, where erosion can increase.", "stretch"],
          ["What is freeze-thaw weathering?", "Water freezes in cracks, expands and forces rock apart", ["Acidic sea water dissolves limestone cliffs", "Waves throw pebbles against a cliff face", "Wind-blown sand polishes rock surfaces"], "Freeze-thaw is a physical weathering process common in cold, wet upland areas.", "foundation"],
          ["Which coastal management method is an example of managed retreat?", "Allowing the sea to flood low-value farmland after moving people and property inland", ["Building a concrete sea wall along the seafront", "Adding rock armour at the foot of a cliff", "Constructing wooden groynes across a beach"], "Managed retreat works with natural processes by sacrificing low-value land to absorb wave energy and create new habitat.", "core"]
        ]
      },
      {
        id: "ecosystems-biomes",
        year: 7,
        name: "Ecosystems & biomes",
        unit: "Physical geography",
        blurb: "Meet the living world and the biomes that cover our planet.",
        facts: [
          ["Ecosystem", "A community of living organisms interacting with their non-living environment"],
          ["Biome", "A large-scale global ecosystem defined by climate, plants and animals"],
          ["Producer", "An organism that makes its own food using energy from the Sun"],
          ["Consumer", "An organism that gets its energy by eating other organisms"],
          ["Decomposer", "An organism that breaks down dead material and returns nutrients to the soil"],
          ["Food chain", "A simple diagram showing the flow of energy from one organism to the next"],
          ["Food web", "A network of interconnected food chains in an ecosystem"],
          ["Nutrient cycle", "The continuous recycling of nutrients between living things, soil, water and air"],
          ["Interdependence", "The way organisms in an ecosystem depend on each other for survival"],
          ["Adaptation", "A feature or behaviour that helps an organism survive in its environment"],
          ["Biodiversity", "The variety of living species in an area"],
          ["Tundra", "A cold, treeless biome with short summers, permafrost and low-growing plants"],
          ["Taiga", "A northern coniferous forest biome with long, cold winters"],
          ["Savanna", "A tropical grassland with scattered trees and distinct wet and dry seasons"],
          ["Desert", "A very dry biome that usually receives less than 250 mm of rainfall a year"],
          ["Tropical rainforest", "A hot, wet, evergreen forest biome with the highest biodiversity on land"]
        ],
        extras: [
          ["Why do few plants grow tall in the tundra?", "The ground is frozen for much of the year and the growing season is short", ["There is too much sunlight in summer", "The soil is too warm for roots", "There is no rain or snow at all"], "Permafrost blocks deep roots and the short summer limits growth, so plants stay low to the ground.", "core"],
          ["Which adaptation helps a cactus survive in a hot desert?", "A thick waxy cuticle that reduces water loss", ["Large, thin leaves that lose water quickly", "Shallow roots that spread only 5 cm", "Dark green bark that absorbs salt"], "Cacti store water in thick stems and have spines and a waxy surface to cut water loss.", "foundation"],
          ["What is the main source of energy for almost all ecosystems?", "The Sun", ["Soil minerals", "Wind", "Decomposers"], "Producers capture sunlight by photosynthesis, and that energy passes along food chains.", "foundation"],
          ["Why are tropical rainforest soils often nutrient-poor despite the lush vegetation?", "Nutrients are stored mainly in the living biomass and recycled very quickly", ["Heavy rain washes all sunlight out of the soil", "No decomposers live in rainforests", "Trees take no nutrients from the soil"], "Warm, wet conditions speed decomposition, but heavy rain leaches nutrients. Most nutrients are held in plants.", "stretch"],
          ["In a food chain, what happens to energy at each trophic level?", "Most energy is lost through respiration, movement and heat, so less reaches the next level", ["All the energy passes unchanged to the next consumer", "Energy increases at each level because animals grow", "Energy is turned into soil at each level"], "Only about 10% of energy is typically transferred between trophic levels. The rest is lost, mainly as heat.", "stretch"],
          ["Which biome is found in a belt across northern Russia, Canada and Scandinavia?", "Taiga", ["Savanna", "Tundra", "Mediterranean scrub"], "The taiga is the northern coniferous forest belt, south of the treeless tundra.", "foundation"],
          ["What would most likely happen if wolves were removed from a food web containing deer and plants?", "Deer numbers could rise and overgraze the plants", ["Plants would immediately disappear because wolves eat them", "Deer would switch to eating wolves", "Nothing would change because wolves are decomposers"], "Removing a top predator can let herbivore numbers grow, which increases grazing pressure on producers.", "core"],
          ["Which statement best describes the distribution of biomes from the Equator towards the poles?", "Tropical rainforest gives way to savanna, desert or temperate forest, then taiga and tundra", ["Tundra lies at the Equator and rainforest at the poles", "Deserts occur only at the poles", "Every biome appears at every latitude"], "Biomes broadly follow climate belts, with the warmest, wettest tropics near the Equator and cold tundra near the poles.", "core"]
        ]
      }
      ,
      /* ───────────────────────── YEAR 8 ───────────────────────── */
      {
        id: "development-inequality",
        year: 8,
        name: "Development & global inequality",
        unit: "Human geography",
        blurb: "Measure development and ask why the world is so unequal.",
        gen: "geo-development-maths",
        facts: [
          ["Development", "The process of improving people's quality of life and standard of living"],
          ["GDP", "The total value of goods and services produced by a country in one year"],
          ["GDP per capita", "A country's GDP divided by its population"],
          ["HDI", "A development measure from 0 to 1 combining income, life expectancy and education"],
          ["Life expectancy", "The average number of years a person is expected to live"],
          ["Literacy rate", "The percentage of adults who can read and write"],
          ["Infant mortality rate", "The number of deaths of children under one year old per 1,000 live births"],
          ["Birth rate", "The number of live births per 1,000 people per year"],
          ["Death rate", "The number of deaths per 1,000 people per year"],
          ["Natural increase", "The gap between birth rate and death rate when births exceed deaths"],
          ["Absolute poverty", "A situation where people cannot afford basic necessities such as food, clean water and shelter"],
          ["Relative poverty", "A situation where people are poor compared with others in the same society"],
          ["Gini coefficient", "A measure of income inequality where 0 means perfect equality and 1 means complete inequality"],
          ["Informal economy", "Work that is not officially registered, regulated or taxed, such as street trading"],
          ["Colonialism", "The control by one country over another territory and its people, often for economic gain"],
          ["Terms of trade", "The ratio of export prices to import prices for a country"]
        ],
        extras: [
          ["Which measure combines income, education and life expectancy into a single development score?", "Human Development Index (HDI)", ["Gross Domestic Product (GDP)", "Gini coefficient", "Infant mortality rate"], "The HDI is a composite index from 0 to 1. It uses GNI per capita, mean and expected years of schooling, and life expectancy.", "foundation"],
          ["What does a Gini coefficient of 0.6 rather than 0.25 show?", "A much more unequal distribution of income", ["A much higher average income", "A lower life expectancy", "A smaller total population"], "The Gini coefficient rises as inequality increases: 0 is perfect equality and 1 is complete inequality.", "stretch"],
          ["Why can a country have a high GDP but a low GDP per capita?", "Its population is very large compared with the size of its economy", ["Its people all have very high incomes", "It has no natural resources", "GDP does not count services"], "GDP per capita divides total output by population, so a large population pulls the average down.", "core"],
          ["Which of these is a consequence of colonialism that can still affect development today?", "Borders drawn for colonial convenience and economies focused on exporting raw materials", ["All former colonies were left with equal wealth", "Former colonies were banned from international trade", "Colonial powers built identical industries in every colony"], "Colonial rule often created export-dependent economies and arbitrary borders, which can contribute to instability and uneven development.", "stretch"],
          ["What is the difference between absolute and relative poverty?", "Absolute poverty means lacking basic necessities; relative poverty means being poor compared with others in the same society", ["Absolute poverty only happens in HICs; relative poverty only happens in LICs", "Relative poverty means having no income at all", "Absolute poverty is measured only by the Gini coefficient"], "Absolute poverty is about falling below a basic living standard. Relative poverty depends on the society's average living standards.", "core"],
          ["A country has a birth rate of 38 and a death rate of 12 per 1,000. What is its natural increase per 1,000?", "26", ["50", "24", "3.2"], "Natural increase is birth rate minus death rate: 38 − 12 = 26 per 1,000 people per year.", "foundation"],
          ["Which statement about the Brandt Line is correct?", "It was drawn in the 1980s to separate richer northern countries from poorer southern countries", ["It marks the boundary between Europe and Asia", "It shows the line of the Equator", "It is a physical wall along the US–Mexico border"], "The Brandt Line is a simple model of the global north–south development divide. It is criticised because it hides inequality within countries.", "core"],
          ["Why is a single-commodity economy, such as one dependent on cocoa exports, vulnerable?", "A fall in world price or a poor harvest can cut national income sharply", ["It cannot trade with other countries", "It always has a high Gini coefficient", "It has no need for infrastructure"], "Dependence on one export exposes a country to price changes, bad weather and falling demand. Diversification reduces this risk.", "stretch"]
        ]
      },
      {
        id: "urbanisation-megacities",
        year: 8,
        name: "Urbanisation & megacities",
        unit: "Human geography",
        blurb: "See why cities boom, how they grow and the challenges they face.",
        gen: "geo-urban-maths",
        facts: [
          ["Urbanisation", "The increasing proportion of a country's population living in towns and cities"],
          ["Megacity", "A city with a population of more than 10 million people"],
          ["Rural-urban migration", "The movement of people from the countryside to towns and cities"],
          ["Push factor", "A negative reason that encourages someone to leave their home area"],
          ["Pull factor", "A positive reason that attracts someone to move to a new place"],
          ["Urban sprawl", "The uncontrolled outward growth of a city into surrounding countryside"],
          ["Squatter settlement", "An area of informal housing built without legal permission and often lacking basic services"],
          ["Informal sector", "Small-scale work that is not officially registered, regulated or taxed"],
          ["Counter-urbanisation", "The movement of people from cities to villages and rural areas"],
          ["Gentrification", "The regeneration of a run-down urban area that often raises house prices and rents"],
          ["Brownfield site", "Land in a town or city that has been built on before and is now available for redevelopment"],
          ["Greenfield site", "Undeveloped land in the countryside that has not been built on before"],
          ["Site", "The actual land on which a settlement is built"],
          ["Situation", "The position of a settlement in relation to its surrounding area and features"],
          ["Urban regeneration", "The investment and improvement of a run-down urban area"],
          ["Commuting", "Travelling regularly between home and work, usually over some distance"]
        ],
        extras: [
          ["Which combination contains only push factors for rural-urban migration?", "Poor crop harvests, limited services and few jobs", ["Better schools, higher wages and improved healthcare", "Good transport links, family already living there and more entertainment", "Clean water, secure land and higher farm prices"], "Push factors are negative conditions at the place of origin. The other options are pull factors that attract people to cities.", "foundation"],
          ["Why do squatter settlements often develop rapidly in cities such as Lagos or Mumbai?", "High rents and a shortage of affordable formal housing force new migrants to build their own homes", ["City governments reserve most land for new migrants", "Migrants are legally required to live in informal housing", "There are no jobs in the city for new arrivals"], "Rapid urban growth outpaces house building. Many migrants cannot afford formal housing, so they build on unused or marginal land.", "core"],
          ["What is meant by urban sprawl?", "The spread of a city into surrounding countryside", ["The movement of people from cities to villages", "The redevelopment of old industrial land inside a city", "The growth of high-rise buildings in a city centre"], "Urban sprawl is unplanned outward expansion, often along roads, which can swallow farmland and greenfield sites.", "foundation"],
          ["Which site factor would have been most important for the original growth of a settlement at a river crossing?", "A bridging point where a river could be crossed safely", ["A steep mountain peak with no water", "An isolated desert with few routes", "A coastal cliff with no harbour"], "Bridging points and route junctions attracted trade, people and services. Water supply and flat land are other important site factors.", "core"],
          ["Which is a likely advantage of redeveloping a brownfield site rather than building on a greenfield site?", "It reuses derelict land and existing infrastructure, reducing pressure on the countryside", ["It is always cheaper because the land is untouched", "It avoids the need to clean up any pollution", "It guarantees no local opposition"], "Brownfield sites can be harder to clean up, but reusing them protects countryside and makes use of existing roads, pipes and services.", "stretch"],
          ["What is counter-urbanisation?", "The movement of people from cities to surrounding villages and rural areas", ["The movement of people from villages into city centres", "The growth of a city into a megacity", "The forced removal of people from informal settlements"], "Counter-urbanisation is outward movement from cities, often driven by cheaper housing, more space, remote working or improved transport.", "core"],
          ["Which statement about gentrification is correct?", "It can improve buildings and services but may price poorer residents out of the area", ["It only happens in rural villages", "It always makes housing cheaper for existing residents", "It describes the decline of a city centre"], "Gentrification brings investment, but rising rents and house prices can displace lower-income residents.", "stretch"],
          ["What is a megacity?", "A city with more than 10 million people", ["A city with more than 1 million people", "Any capital city in a low-income country", "A city that has no rural-urban migration"], "Megacities have over 10 million residents. Most are in Asia and many are growing quickly.", "foundation"]
        ]
      },
      {
        id: "tectonic-hazards",
        year: 8,
        name: "Tectonic hazards",
        unit: "Physical geography",
        blurb: "Uncover the moving plates that shape earthquakes and volcanoes.",
        facts: [
          ["Tectonic plate", "A large section of the Earth's crust that moves slowly over the mantle"],
          ["Plate margin", "The boundary where two tectonic plates meet"],
          ["Destructive margin", "A boundary where two plates move towards each other and one is forced beneath the other"],
          ["Constructive margin", "A boundary where two plates move apart and magma rises to form new crust"],
          ["Conservative margin", "A boundary where two plates slide past each other in opposite directions"],
          ["Subduction", "The process where a denser oceanic plate sinks beneath a continental plate into the mantle"],
          ["Mantle", "The thick layer of hot, semi-molten rock between the crust and the core"],
          ["Focus", "The point underground where an earthquake begins"],
          ["Epicentre", "The point on the Earth's surface directly above an earthquake's focus"],
          ["Seismic waves", "Vibrations that travel through the Earth from an earthquake focus"],
          ["Magma", "Molten rock beneath the Earth's surface"],
          ["Lava", "Molten rock that reaches the Earth's surface through a volcano"],
          ["Pyroclastic flow", "A fast-moving, deadly cloud of hot gas, ash and rock from a volcano"],
          ["Lahar", "A destructive mudflow made of volcanic ash mixed with water"],
          ["Shield volcano", "A broad, gently sloping volcano formed by runny, low-silica lava"],
          ["Composite volcano", "A steep-sided cone built from alternating layers of ash and thick lava"],
          ["Richter scale", "A logarithmic scale that measures the magnitude of an earthquake"],
          ["Mercalli scale", "A scale that measures the observed effects and damage of an earthquake"],
          ["Seismometer", "An instrument that detects and records ground shaking"]
        ],
        extras: [
          ["Why do most volcanoes and earthquakes occur around the Pacific Ring of Fire?", "Several tectonic plates meet there, creating destructive, constructive and conservative margins", ["It is the only place where the Earth's mantle is hot", "It lies at the centre of a tectonic plate", "The Moon's gravity pulls magma towards the Pacific"], "The Ring of Fire follows plate boundaries around the Pacific Ocean, where subduction, rifting and sliding generate hazards.", "foundation"],
          ["At a destructive margin, why does magma rise to form volcanoes?", "Subducting oceanic crust melts and the magma is less dense than the surrounding rock, so it rises", ["Plates slide past each other and friction turns rock to liquid", "Continental crust floats on top of liquid iron", "Seismic waves push solid rock up to the surface"], "The subducting plate releases water, which lowers the melting point of mantle rock. The magma rises because it is less dense.", "core"],
          ["Why do earthquakes happen at conservative margins?", "Plates stick as they slide, build up friction and suddenly jerk past each other", ["One plate sinks beneath the other and melts", "Magma explodes out of a central vent", "Glaciers push down on the crust"], "At conservative margins there is no subduction or new crust, so pressure builds until the plates snap past one another, releasing seismic energy.", "core"],
          ["Which pair are both secondary effects of an earthquake?", "Fires and disease outbreaks in temporary shelters", ["Ground shaking and buildings collapsing", "People trapped under rubble and broken gas pipes", "The rupture at the focus and the arrival of seismic waves"], "Primary effects happen directly from the hazard, such as shaking and collapse. Secondary effects follow later, such as fires, landslides, disease and homelessness.", "stretch"],
          ["Which strategy is an example of monitoring rather than prediction?", "Using a seismometer to record tremors around a volcano", ["Evacuating a town before an eruption", "Building earthquake-resistant houses", "Teaching people what to do in a drill"], "Monitoring uses instruments to watch changes. Prediction tries to forecast when an event will happen; protection and planning reduce harm.", "foundation"],
          ["Why did the 2010 Haiti earthquake cause more deaths than the 2010 Chile earthquake?", "Haiti was poorer, with weaker buildings and less prepared emergency services", ["Haiti's earthquake was far deeper and stronger than Chile's", "Chile had no earthquake that year", "Haiti is on a conservative margin and Chile is not"], "Chile's earthquake was stronger, but Haiti's higher death toll reflected poverty, poor construction, dense housing and weaker emergency response.", "stretch"],
          ["What is the difference between the Richter and Mercalli scales?", "Richter measures earthquake magnitude; Mercalli measures observed effects and damage", ["Richter measures volcanoes; Mercalli measures tsunamis", "Richter measures damage; Mercalli measures magnitude", "They are two names for the same scale"], "Magnitude (Richter or moment magnitude) measures energy released. Mercalli intensity describes how strongly shaking was felt and the damage caused.", "core"],
          ["Why do composite volcanoes often erupt more explosively than shield volcanoes?", "Their lava is thick and sticky, trapping gas until pressure builds up", ["Their lava is runny and flows long distances", "They contain no gas at all", "They form only where plates move apart"], "Composite volcanoes form at destructive margins from viscous, silica-rich lava. Gas cannot escape easily, so eruptions can be explosive.", "stretch"]
        ]
      },
      {
        id: "resources-water",
        year: 8,
        name: "Resources & water",
        unit: "Human geography",
        blurb: "Work out who gets water, who runs short and how we manage it.",
        gen: "geo-water-maths",
        facts: [
          ["Resource", "Something that people need or want and can obtain from the environment"],
          ["Renewable resource", "A resource that can be replaced naturally within a human lifetime, such as wind or timber"],
          ["Non-renewable resource", "A resource that cannot be replaced once it is used up, such as coal or oil"],
          ["Water scarcity", "A shortage of enough clean water to meet people's needs"],
          ["Water stress", "A situation where demand for water is close to or greater than the amount available"],
          ["Water surplus", "A situation where a region has more water available than its people need"],
          ["Water deficit", "A situation where a region needs more water than it naturally receives"],
          ["Water transfer", "The movement of water through pipes or canals from an area of surplus to an area of deficit"],
          ["Aquifer", "An underground layer of rock or soil that can store and transmit water"],
          ["Groundwater", "Water stored beneath the Earth's surface in soil and rock"],
          ["Desalination", "The removal of salt from sea water to make it suitable for drinking or farming"],
          ["Reservoir", "An artificial lake created to store water for supply"],
          ["Water conservation", "The careful management and reduction of water use"],
          ["Water footprint", "The total volume of fresh water used to produce the goods and services a person consumes"],
          ["Virtual water", "The hidden water used to grow, make and transport a product"],
          ["Grey water", "Waste water from sinks, showers and washing machines that can be reused for some purposes"],
          ["Dam", "A barrier built across a river to store water or generate electricity"]
        ],
        extras: [
          ["Which region of the UK typically has a water surplus, and which has a water deficit?", "North-west Scotland has a surplus; south-east England has a deficit", ["South-east England has a surplus; north-west Scotland has a deficit", "The Midlands has a surplus; the whole of Wales has a deficit", "Northern Ireland has a deficit; London has a surplus"], "High rainfall and lower population in the north and west create surplus. The drier, densely populated south-east has a growing deficit.", "foundation"],
          ["What is virtual water?", "The hidden water used to produce and transport a product", ["Water that has been desalinated for drinking", "Rainwater collected in a tank", "Water that flows through a river without being used"], "Virtual water is the water embedded in goods. Importing water-intensive products allows a dry country to save its own water.", "core"],
          ["Which pair are both advantages of desalination?", "It produces fresh water from an unlimited source and is not dependent on rainfall", ["It is cheap and uses little energy", "It creates no waste and needs no coastal location", "It increases rainfall in dry regions"], "Desalination can supply dry coastal regions, but it is expensive, energy-intensive and produces salty waste water.", "core"],
          ["Why can building a large dam cause conflict?", "It can flood land and homes upstream while reducing water downstream", ["It makes water flow uphill", "It stops all evaporation from the reservoir", "It has no effect on people outside the dam"], "Dams can provide water, irrigation and electricity, but they displace communities, alter ecosystems and reduce downstream flow.", "stretch"],
          ["Which example shows water conservation in a household?", "Installing a dual-flush toilet and a water butt in the garden", ["Leaving the tap running while brushing teeth", "Watering the lawn at midday in summer", "Building a dam on a nearby river"], "Low-flush toilets and rainwater collection cut demand for treated mains water.", "foundation"],
          ["Why does farming account for a large share of global fresh water use?", "Crops need large amounts of water for irrigation, especially in dry regions", ["Farm animals do not need water", "Irrigation uses only seawater", "Farms do not use water from rivers or aquifers"], "Agriculture is the largest user of fresh water worldwide, mainly because irrigated crops need reliable supplies.", "stretch"],
          ["What is grey water?", "Waste water from sinks, showers and washing machines that can be reused for non-drinking purposes", ["Sewage from toilets that is safe to drink immediately", "Water taken directly from a river before treatment", "Rainwater that has never been used"], "Grey water can flush toilets or water gardens, reducing demand for drinking-quality water.", "core"],
          ["Why is the Middle East especially vulnerable to water scarcity?", "It has low rainfall, high evaporation and fast-growing demand from cities and farming", ["It has too many rivers and reservoirs", "Its population is falling rapidly", "It has the world's largest rainforests"], "Hot, dry climates with limited freshwater and high demand make water security a major challenge in many Middle Eastern countries.", "stretch"]
        ]
      },
      {
        id: "africa-regional",
        year: 8,
        name: "Africa: a diverse continent",
        unit: "Place studies",
        blurb: "Challenge stereotypes and explore Africa's landscapes, cities and people.",
        facts: [
          ["Sahara", "The vast hot desert that covers much of northern Africa"],
          ["Sahel", "The semi-arid belt south of the Sahara that is at risk of desertification"],
          ["Savanna", "Tropical grassland with scattered trees and distinct wet and dry seasons"],
          ["Nile", "The long river that flows north through north-east Africa into the Mediterranean Sea"],
          ["Lake Victoria", "Africa's largest lake by area, bordered by Uganda, Kenya and Tanzania"],
          ["Great Rift Valley", "A long system of valleys and lakes formed where plates pull apart in eastern Africa"],
          ["Mount Kilimanjaro", "The highest mountain in Africa, a volcano in Tanzania"],
          ["Victoria Falls", "A huge waterfall on the Zambezi River on the border of Zambia and Zimbabwe"],
          ["Nigeria", "Africa's most populous country and a major oil producer"],
          ["Colonialism", "The rule of one country over another territory, which shaped many African borders and economies"],
          ["Pan-Africanism", "A movement promoting unity, identity and cooperation among African countries and peoples"],
          ["Desertification", "The spread of desert-like conditions into once-productive dryland"],
          ["Apartheid", "The former system of legal racial segregation and white minority rule in South Africa"],
          ["African Union", "A continental organisation of African states working on peace, trade and cooperation"],
          ["Informal settlement", "An area of self-built housing lacking secure tenure and reliable services"],
          ["Demographic dividend", "The potential economic growth from a country having a large share of young working-age people"],
          ["Equator", "The line of 0° latitude that crosses Africa through Gabon, the Republic of the Congo, the Democratic Republic of the Congo, Uganda, Kenya and Somalia"]
        ],
        extras: [
          ["How many countries are there in Africa?", "54", ["12", "27", "98"], "Africa has 54 recognised countries, making it the continent with the most countries in the world.", "foundation"],
          ["Why does the Sahel suffer from desertification?", "Overgrazing, deforestation and climate variability remove vegetation that protects the soil", ["Too much irrigation has flooded the land", "The region is covered by tropical rainforest", "Tectonic plates pull the land apart"], "Removing vegetation exposes soil to wind and rain, while droughts make recovery harder. Sustainable land management can help.", "core"],
          ["Which statement about Africa's climate zones is correct?", "The Equator passes through rainforest and savanna regions, while the Sahara desert lies to the north", ["The whole continent is covered by tropical rainforest", "The Sahara lies south of the Equator", "Africa has no temperate climate zones at all"], "Africa has rainforest near the Equator, savanna to north and south, deserts including the Sahara and Kalahari, and Mediterranean climates at the northern and southern tips.", "core"],
          ["What was apartheid?", "A system of legal racial segregation and white minority rule in South Africa", ["A trade agreement between African countries", "A farming method used in the Sahel", "A traditional festival in West Africa"], "Apartheid ended in the early 1990s. Nelson Mandela became South Africa's first Black president in 1994.", "foundation"],
          ["Which combination best explains why Nigeria is an important African economy?", "A large population, oil exports and a growing services sector", ["A small population and no natural resources", "It is located entirely in the Sahara", "It has no cities or ports"], "Nigeria has Africa's largest population, major oil reserves and a rapidly growing services and technology sector.", "core"],
          ["Why is the Great Rift Valley still changing today?", "Tectonic plates are slowly pulling apart, causing faults, volcanoes and earthquakes", ["Glaciers are carving the valley from north to south", "The Nile is depositing sediment that lifts the land", "Trade winds are eroding the valley floor"], "The East African Rift is an active divergent zone. The Somali Plate is moving away from the Nubian Plate.", "stretch"],
          ["What is a demographic dividend?", "The potential economic boost from a large share of young people of working age", ["A payment made by colonial powers to former colonies", "A type of desert farming technique", "An increase in the death rate"], "When fertility falls, a country can benefit from more workers relative to dependants, provided there are jobs, education and health services.", "stretch"],
          ["Which challenge is most associated with rapid urban growth in African cities such as Lagos?", "Pressure on housing, sanitation, transport and jobs", ["A shortage of young people", "Too much unused formal housing", "A rapid fall in population"], "Cities are growing faster than infrastructure. Informal settlements, traffic congestion, waste and limited services are common pressures.", "core"]
        ]
      },
      /* ───────────────────────── YEAR 9 ───────────────────────── */
      {
        id: "climate-change",
        year: 9,
        name: "Climate change",
        unit: "Physical geography",
        blurb: "Understand the evidence, causes, impacts and solutions to a warming world.",
        gen: "geo-climate-maths",
        facts: [
          ["Climate change", "A long-term change in the Earth's average weather patterns"],
          ["Greenhouse effect", "The trapping of heat in the atmosphere by gases such as carbon dioxide and methane"],
          ["Greenhouse gas", "A gas in the atmosphere that absorbs and traps outgoing heat energy"],
          ["Carbon dioxide", "A greenhouse gas released by burning fossil fuels and by deforestation"],
          ["Methane", "A powerful greenhouse gas released by livestock, rice paddies and landfill sites"],
          ["Fossil fuel", "A fuel such as coal, oil or natural gas formed from ancient organic remains"],
          ["Deforestation", "The large-scale permanent removal of trees from an area"],
          ["Global warming", "The rise in the Earth's average surface temperature"],
          ["Carbon footprint", "The total amount of greenhouse gases produced directly or indirectly by a person, product or activity"],
          ["Carbon sink", "A natural store such as a forest or ocean that absorbs more carbon than it releases"],
          ["Mitigation", "Action that reduces the causes of climate change, such as cutting emissions"],
          ["Adaptation", "Action that helps people live with the effects of climate change"],
          ["Sea-level rise", "The rise in global sea levels caused mainly by thermal expansion and melting ice"],
          ["Extreme weather", "Unusually severe weather such as heatwaves, droughts, floods or storms"],
          ["Paris Agreement", "A 2015 international treaty in which countries agreed to limit global temperature rise"],
          ["Net zero", "A balance where the greenhouse gases emitted are equal to those removed from the atmosphere"]
        ],
        extras: [
          ["What is the difference between the natural greenhouse effect and the enhanced greenhouse effect?", "The natural effect keeps Earth warm enough for life; the enhanced effect is extra warming from human emissions", ["The natural effect is caused by humans; the enhanced effect is caused by volcanoes", "The enhanced effect cools the planet", "They are two names for the same thing"], "Greenhouse gases naturally trap some heat. Human activities add extra greenhouse gases, strengthening the effect and warming the planet.", "foundation"],
          ["Which is the best example of climate change adaptation?", "Breeding drought-resistant crops in a region facing more frequent droughts", ["Switching from coal to offshore wind power", "Planting trees to absorb carbon dioxide", "Putting a tax on aviation fuel"], "Adaptation means adjusting to live with climate impacts. Mitigation means reducing greenhouse gas emissions.", "core"],
          ["Which evidence do scientists use to reconstruct climate over hundreds of thousands of years?", "Air bubbles trapped in ice cores", ["Newspaper weather reports from the 1800s", "Satellite photographs from the last 50 years", "Tree rings from the last decade only"], "Ice cores preserve bubbles of ancient air. Together with tree rings, ocean sediments and coral, they show past temperatures and carbon dioxide levels.", "stretch"],
          ["Why does sea level rise when the Earth warms?", "Ocean water expands as it warms and melting land ice adds water to the oceans", ["Sea water freezes and takes up more space", "More rain falls directly onto the sea", "The ocean floor rises as ice melts"], "Thermal expansion of ocean water and meltwater from glaciers and ice sheets are the main causes of sea-level rise.", "core"],
          ["Which list contains only greenhouse gases?", "Carbon dioxide, methane and nitrous oxide", ["Oxygen, nitrogen and argon", "Carbon dioxide, oxygen and helium", "Nitrogen, methane and neon"], "Carbon dioxide, methane, nitrous oxide and water vapour are greenhouse gases. Oxygen and nitrogen do not trap much outgoing heat.", "foundation"],
          ["Why are low-lying island nations such as the Maldives especially vulnerable to climate change?", "Rising seas, coastal erosion and saltwater in fresh water threaten land and homes", ["They are located in the Arctic and face extreme cold", "They have no coastline", "They produce most of the world's greenhouse gases"], "Low elevation and dependence on coastal fresh water make island states vulnerable to sea-level rise and storms, although they emit few greenhouse gases.", "core"],
          ["What does net zero mean?", "The greenhouse gases added to the atmosphere are balanced by those removed", ["No greenhouse gases are produced anywhere", "The average global temperature stops changing immediately", "All fossil fuels are banned"], "Net zero means balancing remaining emissions with removals or offsets. It is different from zero emissions.", "core"],
          ["Which natural factor can cause climate change over tens of thousands of years?", "Changes in the Earth's orbit and tilt alter how much solar energy reaches the planet", ["People burning coal since the Industrial Revolution", "Cars releasing carbon monoxide in cities", "Factories dumping waste into rivers"], "Orbital (Milankovitch) cycles change the distribution of sunlight and helped drive the ice ages. Recent rapid warming is driven mainly by human greenhouse gas emissions.", "stretch"]
        ]
      },
      {
        id: "biodiversity-ecosystems",
        year: 9,
        name: "Ecosystems & biodiversity",
        unit: "Physical geography",
        blurb: "See how life is connected, why it is under threat and how to protect it.",
        facts: [
          ["Biodiversity", "The variety of plant and animal species in an area"],
          ["Habitat", "The natural home or environment of a plant or animal"],
          ["Species", "A group of organisms that can breed together to produce fertile offspring"],
          ["Nutrient cycle", "The recycling of nutrients between biomass, litter, soil and rocks in an ecosystem"],
          ["Biomass", "The total mass of living organisms in an area"],
          ["Litter", "The surface layer of dead leaves and other organic material in an ecosystem"],
          ["Tropical rainforest", "A dense, evergreen forest found near the Equator with high rainfall and high biodiversity"],
          ["Coral reef", "A diverse underwater ecosystem built by tiny animals called coral polyps"],
          ["Mangrove", "A salt-tolerant tree or shrub that grows along tropical coastlines"],
          ["Deforestation", "The permanent removal of forest, usually for timber, farming or mining"],
          ["Eutrophication", "The enrichment of water with nutrients, causing excessive algae growth and low oxygen"],
          ["Invasive species", "A non-native species that spreads rapidly and harms native wildlife"],
          ["Overfishing", "Catching fish faster than populations can reproduce"],
          ["Conservation", "The protection and careful management of natural environments and wildlife"],
          ["Sustainable development", "Development that meets present needs without preventing future generations from meeting theirs"],
          ["Poaching", "The illegal hunting or capture of wild animals"]
        ],
        extras: [
          ["Why are coral reefs found mainly in warm, shallow, clear tropical seas?", "Corals need sunlight and warm water to survive, and clear water lets light reach them", ["Corals need cold, dark, deep water", "Corals only grow where rivers carry heavy silt", "Corals cannot survive in salt water"], "Tiny algae living inside coral polyps need sunlight for photosynthesis. Warm, shallow, clear water lets light reach them.", "core"],
          ["What causes eutrophication in a lake?", "Fertiliser runoff adds nutrients, causing algal blooms that use up oxygen when they decay", ["Too many fish eat all the algae", "Cold weather freezes all the oxygen into the ice", "Trees absorb all the nitrates from the water"], "Excess nutrients from fertiliser or sewage trigger algae growth. Decomposers then use up oxygen, harming fish and other life.", "stretch"],
          ["Why does clearing rainforest for farming often lead to poor crop yields after a few years?", "The soil's nutrients are mainly in the vegetation, and heavy rain leaches nutrients once trees are removed", ["The soil is permanently frozen", "Rainforest soil contains no minerals at all", "Crops cannot grow in hot climates"], "Rainforest soils are often thin and acidic. Most nutrients are stored in living plants, and removal exposes soil to leaching and erosion.", "stretch"],
          ["Which strategy best protects biodiversity in a fragmented landscape?", "Creating wildlife corridors that link separated habitats", ["Replacing native forest with a single fast-growing tree species", "Draining wetlands for farmland", "Introducing more non-native predators"], "Corridors let species move, feed and breed between patches, which reduces the harmful effects of fragmentation.", "core"],
          ["Why is high biodiversity important for human societies?", "It provides medicines, food, clean water and resilience against pests and disease", ["It makes ecosystems less stable", "It prevents all plants from photosynthesising", "It only matters to wildlife, not people"], "Biodiversity supports ecosystem services such as pollination, fertile soil, medicine and food security. Diverse systems can better withstand shocks.", "foundation"],
          ["Which marine example shows overfishing?", "Catching cod faster than stocks can breed, so populations fall", ["Leaving areas of sea unfished so stocks recover", "Using nets with escape panels for young fish", "Fishing only within a quota set by scientists"], "Overfishing happens when the catch exceeds reproduction. Quotas, marine protected areas and gear changes can help stocks recover.", "foundation"],
          ["What is an invasive species?", "A non-native species that spreads rapidly and harms native wildlife", ["A native species that is protected by law", "Any species that migrates each year", "A species that lives only in zoos"], "Invasive species often lack natural predators in their new environment and outcompete or prey on native species.", "core"],
          ["The UK's beaver reintroduction projects are an example of what?", "Rewilding and restoring natural ecosystem processes", ["Commercial deep-sea fishing", "Desertification", "Building hard flood defences"], "Beavers are ecosystem engineers. Their dams and ponds can create wetlands, store water and support other wildlife.", "stretch"]
        ]
      },
      {
        id: "population-migration",
        year: 9,
        name: "Population & migration",
        unit: "Human geography",
        blurb: "Crunch the numbers on population and discover why people move.",
        gen: "geo-population-maths",
        facts: [
          ["Population density", "The average number of people living per square kilometre"],
          ["Population distribution", "The way people are spread out across an area"],
          ["Birth rate", "The number of live births per 1,000 people per year"],
          ["Death rate", "The number of deaths per 1,000 people per year"],
          ["Natural increase", "The rise in population when the birth rate is higher than the death rate"],
          ["Natural decrease", "A fall in population when the death rate is higher than the birth rate"],
          ["Migration", "The movement of people from one place to another to live"],
          ["Emigration", "Leaving one's own country to settle in another"],
          ["Immigration", "Arriving in a country from abroad to live there"],
          ["Net migration", "The difference between the number of immigrants and emigrants"],
          ["Refugee", "A person forced to flee their country because of war, persecution or disaster"],
          ["Asylum seeker", "A person who has fled their country and is waiting for a decision on refugee status"],
          ["Internally displaced person", "Someone forced to leave their home but who stays inside their own country"],
          ["Ageing population", "A population with a rising proportion of older people"],
          ["Population pyramid", "A graph showing the age and sex structure of a population"],
          ["Dependency ratio", "The ratio of people not in work to those in work"]
        ],
        extras: [
          ["Which area is sparsely populated mainly because of its extremely cold climate?", "Northern Siberia", ["The Ganges Valley", "Western Europe", "Java"], "Northern Siberia has permafrost, very cold winters and few routes, so population density is very low.", "foundation"],
          ["Why does Japan have an ageing population?", "Low birth rates and long life expectancy mean a growing share of older people", ["Very high birth rates and short life expectancy", "Large numbers of young people emigrating every month", "A ban on healthcare for older people"], "Japan has one of the world's lowest birth rates and highest life expectancies. This raises spending on pensions and healthcare and shrinks the workforce.", "core"],
          ["What is the difference between a refugee and an internally displaced person?", "A refugee crosses an international border; an internally displaced person stays in their own country", ["A refugee stays at home; an internally displaced person moves abroad", "An internally displaced person is always a tourist", "A refugee moves only for better weather"], "Both are forced to flee, but a refugee crosses a border and has rights under international law. An IDP remains inside their own country.", "core"],
          ["Which policy would a government use to try to raise a falling birth rate?", "Offering paid parental leave and affordable childcare", ["Raising the retirement age", "Closing maternity wards", "Encouraging more young people to emigrate"], "Pronatalist policies make having children more affordable, for example through leave, childcare and cash bonuses.", "stretch"],
          ["A country has 2.4 million immigrants and 1.1 million emigrants in a year. What is its net migration?", "+1.3 million", ["+3.5 million", "−1.3 million", "+2.2 million"], "Net migration = immigrants − emigrants = 2.4 − 1.1 = +1.3 million. More people arrived than left.", "foundation"],
          ["What does the dependency ratio compare?", "The number of dependants, such as children and older people, with the working-age population", ["The number of births with the number of deaths", "The urban population with the rural population", "The number of immigrants with the number of emigrants"], "A high dependency ratio means fewer working-age people to support children and older people, which can strain services and taxes.", "core"],
          ["Which statement about population distribution in Egypt is correct?", "Most people live along the Nile Valley and delta, while much of the desert is almost empty", ["People are spread evenly across the whole country", "Most people live in the Western Desert", "The Nile delta has the lowest population density in Egypt"], "Water, fertile soil, jobs and cities attract people to the Nile. The surrounding deserts are sparsely populated.", "stretch"],
          ["What is the main pull factor encouraging migration from Poland to the UK after 2004?", "Better-paid work and job opportunities in the UK", ["War in the UK", "A colder climate in the UK", "Lower wages in the UK"], "Higher wages and labour shortages in sectors such as construction and food processing attracted many Polish migrants after Poland joined the EU in 2004.", "core"]
        ]
      },
      {
        id: "globalisation-development",
        year: 9,
        name: "Globalisation & development",
        unit: "Human geography",
        blurb: "Trace how trade, TNCs and technology connect economies around the world.",
        facts: [
          ["Globalisation", "The growing connections between countries through trade, travel, technology and culture"],
          ["Transnational corporation", "A large company that operates in more than one country"],
          ["Outsourcing", "Moving a business activity to an outside company, often in another country"],
          ["Offshoring", "Moving production or services to another country to reduce costs"],
          ["Global supply chain", "The network of companies, people and transport that produces and delivers a product"],
          ["Trade", "The buying and selling of goods and services between countries"],
          ["Export", "A good or service sold to another country"],
          ["Import", "A good or service bought from another country"],
          ["Tariff", "A tax charged on imported goods"],
          ["Fair trade", "A trading system that aims to give producers in developing countries a fairer price and better conditions"],
          ["Foreign direct investment", "Investment by a company based abroad in a country's businesses or infrastructure"],
          ["Containerisation", "The use of standard steel containers to move goods cheaply between ships, trains and lorries"],
          ["Cultural globalisation", "The spread of ideas, media, food and lifestyles around the world"],
          ["Protectionism", "Government policies such as tariffs that restrict imports to protect domestic industries"],
          ["Intermediate technology", "Simple, affordable technology that local people can build, maintain and repair"],
          ["Trade bloc", "A group of countries that agree to reduce trade barriers with each other"],
          ["Global shift", "The movement of manufacturing from developed countries to emerging economies"]
        ],
        extras: [
          ["Which of these is an advantage of a TNC opening a factory in a low-income country?", "It creates local jobs and can bring new skills and infrastructure", ["It guarantees all profits stay in the host country", "It removes the need for any environmental rules", "It always pays the same wages as in the company's home country"], "TNC investment can create jobs, tax revenue and training. Critics worry about low wages, profit leaving the country and environmental damage.", "foundation"],
          ["What is the difference between outsourcing and offshoring?", "Outsourcing uses an outside company; offshoring moves work to another country, whether or not the company is external", ["Outsourcing means selling abroad; offshoring means buying abroad", "They are exactly the same thing", "Outsourcing only applies to factories; offshoring only applies to farms"], "A company can outsource to a firm in its own country or offshore work to its own overseas branch. The two terms can overlap.", "stretch"],
          ["How has containerisation accelerated globalisation?", "Standard containers make loading and moving goods between ships, trains and lorries much cheaper and faster", ["It makes goods too fragile to export", "It increases the cost of sea transport", "It stops countries from trading with each other"], "Before containers, cargo was handled piece by piece. Standard boxes allow rapid transfer between transport types, cutting costs and boosting trade.", "core"],
          ["Which statement best describes Fairtrade?", "It sets minimum prices and standards to support producers and workers in developing countries", ["It bans all trade with developing countries", "It removes tariffs on all manufactured goods", "It encourages companies to move factories to HICs"], "Fairtrade certification covers products such as coffee, cocoa and bananas. It aims to give producers stability, a social premium and better working conditions.", "core"],
          ["Why can a TNC supply chain create jobs in several countries?", "Different stages, such as growing, making parts, assembling and selling, happen in different places", ["All stages must happen in the company's home country", "Only the final shop creates any employment", "Supply chains cannot cross national borders"], "A global supply chain spreads production geographically to use resources, skills and lower costs. Each stage can employ workers in a different country.", "foundation"],
          ["Which is a criticism of globalisation?", "Benefits are uneven, and many manufacturing workers in HICs have lost jobs to lower-cost countries", ["It has made all countries equally wealthy", "It has stopped international trade completely", "It has reduced access to foreign foods and products"], "Globalisation can lower prices and spread technology, but gains are uneven. Some workers and communities lose out as industries relocate.", "stretch"],
          ["Which example is intermediate technology?", "A low-cost solar water pump that local people can build and repair", ["A nuclear power station built by foreign engineers", "A high-speed rail line imported at huge cost", "An automated factory requiring specialist technicians"], "Intermediate technology is small-scale, affordable, uses local materials where possible and is easy to maintain, making it suitable for rural communities.", "core"],
          ["What is protectionism?", "Policies such as tariffs that restrict imports to shield domestic producers", ["Removing all taxes on imported goods", "Encouraging companies to move all factories abroad", "A system that guarantees free trade between every country"], "Tariffs, quotas and subsidies can protect home industries and jobs, but they can raise prices and invite retaliation from trading partners.", "stretch"]
        ]
      },
      {
        id: "fieldwork-skills",
        year: 9,
        name: "Fieldwork & geographical skills",
        unit: "Geographical skills",
        blurb: "Plan fair tests, collect solid data and turn numbers into answers.",
        gen: "geo-fieldwork-stats",
        facts: [
          ["Hypothesis", "A testable statement that a geographical investigation aims to prove or disprove"],
          ["Primary data", "Information collected first-hand by the researcher, such as a survey or measurement"],
          ["Secondary data", "Information gathered by someone else, such as census records or published maps"],
          ["Quantitative data", "Numerical information that can be measured and counted"],
          ["Qualitative data", "Non-numerical information such as descriptions, opinions or images"],
          ["Sampling", "Selecting a smaller group or set of points to represent a larger population"],
          ["Systematic sampling", "Collecting data at regular intervals along a line or across an area"],
          ["Stratified sampling", "Dividing a population into groups and sampling in proportion from each"],
          ["Random sampling", "Choosing sample points entirely by chance so every point has an equal chance"],
          ["Questionnaire", "A set of written questions used to collect people's views or experiences"],
          ["Pilot study", "A small trial run of an investigation to test and improve methods"],
          ["Environmental Quality Survey", "A scored checklist used to rate features such as litter, noise and greenery"],
          ["Bipolar survey", "A scale with opposite words at each end used to record opinions between two extremes"],
          ["Range", "The difference between the highest and lowest values in a data set"],
          ["Anomaly", "A result that does not fit the general pattern and may be due to an error"],
          ["Reliability", "How consistent and repeatable a measurement or result is"],
          ["Bias", "A factor that unfairly influences results or makes a sample unrepresentative"],
          ["Mean", "The total of all values divided by the number of values"],
          ["Median", "The middle value when data are arranged in order"]
        ],
        extras: [
          ["Why is a pilot study useful before collecting the main data?", "It tests the methods and sampling so problems can be fixed before the full survey", ["It replaces the need for a hypothesis", "It guarantees the results will prove the hypothesis", "It allows researchers to make up missing data"], "A pilot study is a small trial. It checks that questions are clear, recording sheets work and sample sizes are sensible.", "foundation"],
          ["A student wants to compare environmental quality in five land-use zones. Which sampling method is most suitable?", "Stratified sampling, taking a number of sites in proportion to the size of each zone", ["Random sampling from one street only", "Opportunity sampling at the busiest shop", "Sampling only where the teacher is standing"], "Stratified sampling ensures every zone is represented fairly, in proportion to its area or number of sites.", "stretch"],
          ["Which question in a questionnaire is most likely to introduce bias?", "Do you agree that the beautiful new park has improved this lovely area?", ["How often do you visit the park each month?", "What is your age group?", "How did you travel here today?"], "Leading questions push people towards one answer. Neutral wording and clear options give more reliable results.", "core"],
          ["What is the median of 3, 7, 4, 9, 5, 6, 8?", "6", ["5", "7", "4.5"], "Put the values in order: 3, 4, 5, 6, 7, 8, 9. The middle value is 6.", "core"],
          ["Why might the mean be a misleading average when one result is an extreme anomaly?", "A single very high or low value can pull the mean away from the typical value", ["The mean ignores the highest and lowest values", "The mean can only be used with words", "The mean is always the middle number"], "The mean uses every value, so outliers affect it strongly. The median is often more representative in that case.", "stretch"],
          ["A student records pebble size at points every 10 m along a beach. What sampling method is this?", "Systematic sampling", ["Stratified sampling", "Opportunity sampling", "Random sampling"], "Collecting data at regular intervals along a line is systematic sampling. It covers the whole beach in a consistent way.", "foundation"],
          ["Which is an example of qualitative fieldwork data?", "Written field notes describing the noise and smell of a street", ["The number of cars passing in five minutes", "The width of a river in metres", "A score of 4 out of 5 for litter"], "Qualitative data are non-numerical, such as descriptions, sketches, photos and interview quotes. Numerical counts and scores are quantitative.", "foundation"],
          ["How can a student improve the reliability of traffic counts?", "Repeat the count at the same time and place and check that results are similar", ["Count only the cars they expect to see", "Do one count at a different time each day", "Guess the numbers for the missing minutes"], "Repeating measurements under the same conditions tests consistency. Reliability means results can be repeated and trusted.", "core"]
        ]
      },
      /* ───────────────────────── YEAR 10 ───────────────────────── */
      {
        id: "gcse-tectonic-hazards",
        year: 10,
        name: "Tectonic hazards",
        unit: "Physical geography",
        blurb: "Dig into plate margins, deadly effects and how people manage tectonic risk.",
        facts: [
          ["Natural hazard", "A natural event that threatens people or property"],
          ["Tectonic hazard", "A hazard caused by the movement of the Earth's crust, such as an earthquake or volcanic eruption"],
          ["Destructive plate margin", "Where an oceanic plate subducts beneath a continental plate, forming volcanoes and deep earthquakes"],
          ["Constructive plate margin", "Where plates move apart and magma rises to create new crust and shield volcanoes"],
          ["Conservative plate margin", "Where plates slide past each other, causing friction and earthquakes"],
          ["Subduction zone", "The long, deep trench and sloping zone where one plate sinks beneath another"],
          ["Oceanic crust", "The thinner, denser crust that lies beneath the oceans"],
          ["Continental crust", "The thicker, less dense crust that forms the continents"],
          ["Primary effect", "An immediate consequence of a hazard, such as buildings collapsing during shaking"],
          ["Secondary effect", "An indirect consequence that follows a hazard, such as fires, disease or landslides"],
          ["Immediate response", "Action taken straight away after a hazard, such as search and rescue"],
          ["Long-term response", "Action taken over months or years to rebuild and reduce future risk"],
          ["Monitoring", "Using instruments to record volcanic or seismic activity"],
          ["Protection", "Engineering or building measures designed to reduce damage from a hazard"],
          ["Planning", "Preparing people and services for hazards through education, drills, land-use zones and emergency plans"],
          ["Hazard risk", "The probability of a hazard causing harm, shaped by vulnerability and capacity to cope"]
        ],
        extras: [
          ["Why do the Nepal (2015) and Chile (2010) earthquakes have different impacts even though both were powerful?", "Nepal had weaker buildings, poverty and difficult mountainous terrain, which slowed rescue", ["Chile had no earthquake-resistant building codes", "Nepal's earthquake happened under the sea", "Chile has a much larger population than Nepal"], "Impact depends on wealth, building quality, preparedness, population density and access. Chile's stricter codes and emergency planning helped reduce deaths.", "stretch"],
          ["Which is a primary effect of a volcanic eruption?", "Buildings collapsing under the weight of falling ash", ["Fires caused by broken gas pipes after an earthquake", "Disease spreading in crowded shelters", "A tsunami hitting a distant coast an hour later"], "Primary effects happen immediately from the hazard itself. Ash loading, lava flows and pyroclastic flows are direct volcanic effects.", "core"],
          ["Why does Iceland experience both volcanic eruptions and earthquakes?", "It lies on the Mid-Atlantic Ridge, a constructive plate margin where plates pull apart", ["It lies above a destructive margin where the Pacific Plate subducts", "It sits in the middle of a single tectonic plate with no boundary", "It is pulled apart by glacial erosion"], "Iceland is built on the Mid-Atlantic Ridge. Divergence creates fissures, shield volcanoes and frequent earthquakes.", "foundation"],
          ["What is the main purpose of an earthquake early-warning system?", "To detect fast seismic waves and send alerts seconds before stronger shaking arrives", ["To stop tectonic plates from moving", "To measure volcanic ash in the atmosphere", "To predict the exact date of the next earthquake months ahead"], "Warning systems cannot stop earthquakes, but seconds of warning let people take cover, stop trains and shut down gas lines.", "stretch"],
          ["Which response is a long-term strategy after an earthquake?", "Introducing stricter building codes and rebuilding earthquake-resistant homes", ["Searching collapsed buildings for survivors", "Giving out emergency food and water in the first days", "Reopening a rescue airport temporarily"], "Long-term responses aim to rebuild and reduce future risk. Search and rescue and emergency supplies are immediate responses.", "foundation"],
          ["Why did the eruption of Eyjafjallajökull in Iceland in 2010 cause global disruption?", "Its ash cloud closed much of European airspace for several days", ["Its lava flow destroyed London", "It caused a magnitude 9 earthquake in Japan", "Its ash cloud covered the whole Southern Hemisphere for a year"], "Fine ash can melt in jet engines and damage them. Safety concerns closed airspace, cancelling thousands of flights and disrupting trade.", "core"],
          ["Which combination best explains why a volcanic eruption in a low-income country may cause more deaths than one in a high-income country?", "Denser housing, weaker emergency services and less monitoring and planning", ["Low-income countries always have the largest volcanoes", "High-income countries never experience eruptions", "People in low-income countries refuse to evacuate"], "Risk depends on exposure and vulnerability as well as the size of the hazard. Wealth allows better monitoring, protection and emergency response.", "stretch"],
          ["What does the hazard risk equation show?", "Risk is related to the hazard, exposure and vulnerability divided by capacity to cope", ["Risk depends only on the size of the earthquake", "Risk is zero if a place has never had a hazard", "Risk is the same everywhere on Earth"], "Risk = (hazard × vulnerability × exposure) ÷ capacity to cope. Preparedness and wealth can reduce risk even where hazards are common.", "core"]
        ]
      },
      {
        id: "gcse-weather-climate",
        year: 10,
        name: "Weather hazards & climate change",
        unit: "Physical geography",
        blurb: "Track tropical storms, extreme UK weather and the evidence for a changing climate.",
        facts: [
          ["Global atmospheric circulation", "The large-scale movement of air between the Equator and the poles, transferring heat"],
          ["Hadley cell", "A tropical circulation cell where warm air rises at the Equator and sinks around 30° latitude"],
          ["Ferrel cell", "A mid-latitude circulation cell that moves air towards the poles and drives UK weather systems"],
          ["Polar cell", "A circulation cell where cold dense air sinks at the poles and flows towards lower latitudes"],
          ["Coriolis effect", "The apparent deflection of moving air or water caused by the Earth's rotation"],
          ["Jet stream", "A fast band of high-altitude wind that steers weather systems and aircraft"],
          ["Tropical storm", "An intense low-pressure storm that forms over warm tropical oceans with winds of at least 119 km/h"],
          ["Eye", "The calm, clear centre of a tropical storm with sinking air and light winds"],
          ["Eyewall", "The ring of strongest winds and heaviest rain around a tropical storm's eye"],
          ["Storm surge", "A rise in sea level driven by low pressure and strong winds, flooding coasts"],
          ["Saffir–Simpson scale", "A scale from 1 to 5 that rates tropical storm wind intensity"],
          ["Drought", "A prolonged period of unusually low rainfall that causes water shortages"],
          ["Heatwave", "An extended period of abnormally hot weather, often defined in the UK as at least three days above a threshold"],
          ["Ice core", "A cylinder of ice drilled from an ice sheet that traps bubbles of ancient atmosphere"],
          ["Milankovitch cycle", "A long-term natural change in the Earth's orbit and tilt that changes the amount of solar energy received"],
          ["Enhanced greenhouse effect", "The extra warming caused by human greenhouse gas emissions adding to the natural greenhouse effect"],
          ["Quaternary period", "The most recent geological period of the last 2.6 million years, marked by repeated ice ages"]
        ],
        extras: [
          ["Which conditions are needed for a tropical storm to form?", "Sea surface temperature above about 27°C, moist air, low wind shear and enough Coriolis effect", ["Cold ocean water below 10°C and strong wind shear", "Dry air over a large desert", "High pressure over a polar ice sheet"], "Warm oceans supply energy and moisture. Rising air forms the storm, and the Coriolis effect makes it spin. Strong wind shear breaks storms apart.", "core"],
          ["Why do tropical storms usually not form within 5° of the Equator?", "The Coriolis effect is too weak there to make the storm rotate", ["There is no ocean water near the Equator", "The sea is too cold near the Equator", "Trade winds do not exist near the Equator"], "Tropical storms need the Coriolis effect to spin. It is zero at the Equator and weak within about 5° of it.", "stretch"],
          ["What happens when a tropical storm moves over land?", "It loses its energy source and weakens as friction increases", ["It gains energy from the dry land", "It becomes stronger because there is no wind", "It turns into an anticyclone immediately"], "Tropical storms draw energy from warm ocean water. Over land, friction slows winds and the supply of moisture is cut off.", "core"],
          ["Which combination of impacts is typical of a tropical storm making landfall?", "Storm surge flooding, wind damage and heavy rain landslides", ["Ash falling from a volcano", "Ground shaking from a tectonic plate", "Glacial flooding from a melting ice sheet"], "Tropical storms bring strong winds, intense rain and coastal storm surges. Secondary impacts include landslides, disease and power cuts.", "foundation"],
          ["How did the UK's 2022 heatwave break records?", "Temperatures exceeded 40°C in England for the first time", ["The UK recorded its wettest summer ever", "Snow fell across all four nations in July", "Temperatures stayed below 20°C all summer"], "Coningsby in Lincolnshire reached 40.3°C on 19 July 2022, the first time the UK recorded over 40°C.", "foundation"],
          ["Why do scientists trust ice cores as evidence of past climate?", "They trap ancient air bubbles and layers that can be dated, showing past carbon dioxide and temperature", ["They contain written weather records from ancient people", "They only show weather from the last ten years", "They are made of volcanic rock"], "Ice sheets build up in layers. Trapped bubbles preserve past atmospheric composition, while oxygen isotopes indicate past temperatures.", "core"],
          ["Which response to a heatwave is an example of adaptation?", "Designing schools and homes with shaded windows and cooling spaces", ["Replacing coal power with solar farms", "Planting trees to absorb carbon dioxide", "Introducing a carbon tax"], "Adaptation changes places and behaviour to cope with heat. Cutting emissions is mitigation.", "foundation"],
          ["What is the main reason the UK is likely to see more extreme rainfall events as the climate warms?", "Warmer air can hold more moisture, so heavy rainfall can be more intense", ["The UK is moving closer to the Equator", "Cold air can hold more water than warm air", "Wind speeds are falling everywhere"], "For every 1°C of warming, air can hold about 7% more water vapour, increasing the risk of intense downpours.", "stretch"]
        ]
      },
      {
        id: "gcse-ecosystems-rainforests",
        year: 10,
        name: "Ecosystems & tropical rainforests",
        unit: "Physical geography",
        blurb: "Explore nutrient cycles, rainforest layers and the fight to save the Amazon.",
        facts: [
          ["Ecosystem", "A natural system made up of living organisms and their non-living environment"],
          ["Biome", "A global-scale ecosystem shaped by climate, such as tropical rainforest or tundra"],
          ["Biosphere", "The zone of Earth where living organisms exist, including land, water and lower atmosphere"],
          ["Hydrosphere", "All the water on Earth, including oceans, rivers, lakes and water vapour"],
          ["Lithosphere", "The rigid outer layer of Earth made of the crust and upper mantle"],
          ["Producer", "An organism such as a plant that converts sunlight into food energy"],
          ["Decomposer", "An organism that breaks down dead matter and releases nutrients"],
          ["Trophic level", "A feeding position in a food chain or food web"],
          ["Biomass", "The dry mass of living material in an ecosystem, usually measured per square metre"],
          ["Leaching", "The washing of dissolved nutrients out of soil by heavy rainfall"],
          ["Buttress root", "A large flared root that supports a tall rainforest tree in shallow soil"],
          ["Drip tip", "A pointed leaf tip that helps heavy rain run off quickly"],
          ["Epiphyte", "A plant that grows on another plant and takes moisture and nutrients from the air and rain"],
          ["Emergent", "The tallest rainforest tree that rises above the continuous canopy"],
          ["Canopy", "The dense upper layer of rainforest tree crowns that captures most sunlight"],
          ["Forest floor", "The dark, damp lowest layer of a rainforest with little sunlight"],
          ["Selective logging", "Cutting only chosen trees of a certain size or species so the forest can recover"],
          ["Agroforestry", "Growing crops or livestock among trees instead of clearing the forest completely"],
          ["Ecotourism", "Responsible travel to natural areas that conserves the environment and helps local people"],
          ["Debt-for-nature swap", "An agreement where part of a country's debt is cancelled in return for protecting nature"]
        ],
        extras: [
          ["Why is the tropical rainforest climate hot and wet all year?", "Strong equatorial sun heats the air, causing low pressure, rising air and heavy convectional rain", ["Cold polar air sinks over the Equator", "The region lies in the rain shadow of the Himalayas", "Mid-latitude depressions bring rain from the Atlantic"], "Near the Equator, intense solar heating drives the Hadley cell. Warm air rises, cools and produces frequent heavy rainfall.", "core"],
          ["Why are rainforest trees often shallow-rooted despite growing very tall?", "Most nutrients and oxygen are in the thin surface soil, so roots spread widely for support", ["The soil is frozen a few centimetres down", "Trees absorb all their water through leaves", "Deep roots would make the trees fall over"], "Rainforest soils are often leached and waterlogged at depth. Buttress roots spread near the surface to anchor huge trunks.", "stretch"],
          ["What can happen to the global carbon cycle when large areas of rainforest are cleared and burned?", "Stored carbon is released as carbon dioxide, adding to the greenhouse effect", ["Carbon is locked away permanently in the soil", "Rainfall decreases because there is more carbon in the air", "The forest begins to absorb more carbon than before"], "Forests are carbon sinks. Burning and decomposing cleared vegetation release carbon dioxide and reduce future carbon uptake.", "core"],
          ["Which combination of activities is a major cause of Amazon deforestation?", "Cattle ranching, soya farming, logging and road building", ["Offshore wind farming and solar panels", "Ecotourism and scientific research", "Replanting native trees and protecting reserves"], "Forest is cleared for pasture, soy and other crops, timber and infrastructure. Roads open up remote areas to further clearance.", "foundation"],
          ["Why does selective logging cause less damage than clear-cutting?", "Only chosen trees are removed, so the canopy and much of the habitat remain", ["It removes all trees but replants them with one species", "It burns the forest to create ash fertiliser", "It floods the forest to create a reservoir"], "Selective logging leaves most trees standing, which protects soil and biodiversity better than clearing the whole area.", "core"],
          ["How can ecotourism help protect a rainforest?", "It gives local people an income from keeping the forest intact", ["It encourages building large resorts in protected areas", "It replaces the forest with cattle pasture", "It pays for logging roads"], "Ecotourism can make conservation valuable to local communities. However, it must be carefully managed to limit visitor impacts.", "core"],
          ["Which management strategy is an example of a debt-for-nature swap?", "A country's debt is partly cancelled in exchange for protecting a rainforest area", ["A country borrows money to clear forest for ranching", "A TNC buys logging rights to an old-growth forest", "A charity pays tourists to visit a reserve"], "Debt-for-nature swaps reduce a country's debt burden while funding conservation. They can protect habitat, though monitoring is essential.", "stretch"],
          ["Why is the Amazon often called a carbon sink?", "Its living biomass absorbs more carbon dioxide through photosynthesis than it releases", ["It stores carbon in underground coal seams", "It releases oxygen that traps heat", "It has no effect on the global carbon cycle"], "Growing rainforest vegetation locks carbon in wood and leaves. Cutting or burning it turns the sink into a carbon source.", "foundation"]
        ]
      },
      {
        id: "gcse-uk-coasts",
        year: 10,
        name: "UK physical landscapes: coasts",
        unit: "Physical geography",
        blurb: "Master coastal processes and compare real UK management schemes.",
        facts: [
          ["Fetch", "The distance of open water over which the wind blows to form waves"],
          ["Constructive wave", "A low-frequency wave with a strong swash and weak backwash that builds a beach"],
          ["Destructive wave", "A high-frequency wave with a weak swash and strong backwash that removes beach material"],
          ["Weathering", "The breakdown of rock in place by weather, plants or chemical action"],
          ["Mass movement", "The downslope movement of rock, soil or mud under gravity"],
          ["Rotational slip", "The curved slump of saturated soil and rock along a cliff, often after heavy rain"],
          ["Hydraulic action", "The force of waves compressing air in cracks, weakening and breaking rock"],
          ["Abrasion", "The scraping and grinding of a cliff by sediment carried in waves"],
          ["Longshore drift", "The zig-zag transport of sediment along a coast by swash and backwash"],
          ["Discordant coastline", "A coast where bands of hard and soft rock lie at right angles to the sea, forming headlands and bays"],
          ["Concordant coastline", "A coast where bands of rock run parallel to the sea, producing a straight coastline"],
          ["Wave-cut notch", "An undercut hollow at the foot of a cliff formed by wave erosion"],
          ["Spit", "A ridge of sand or shingle extending from the shore across part of a bay"],
          ["Bar", "A ridge of sediment that completely closes off a bay from the sea"],
          ["Tombolo", "A ridge of sand or shingle linking an island to the mainland"],
          ["Sand dune", "A mound of wind-blown sand formed behind a beach and stabilised by vegetation"],
          ["Hard engineering", "Man-made structures such as sea walls and groynes built to control coastal processes"],
          ["Soft engineering", "Working with natural coastal processes, for example beach nourishment and dune fencing"],
          ["Managed retreat", "Allowing the sea to flood low-value land in a planned way while moving people and assets inland"],
          ["Shoreline management plan", "A large-scale plan that sets out how a stretch of coast will be managed in the future"]
        ],
        extras: [
          ["Why has Swanage Bay formed between the harder headlands of the Isle of Purbeck?", "Swanage Bay is made of softer, less resistant rock that is eroded faster than the harder surrounding rock", ["Swanage Bay is made of granite that resists waves", "The headlands are made of loose sand", "Longshore drift builds headlands where bays used to be"], "At a discordant coast, alternating bands of hard and soft rock meet the sea at right angles. Soft rock erodes into bays, leaving hard rock as headlands.", "core"],
          ["How does longshore drift move sediment along the Holderness coast?", "Waves approach at an angle, swash carries sediment up the beach diagonally and backwash pulls it straight down", ["Wind blows pebbles straight out to sea", "Tides carry sediment inland along rivers", "Glaciers push sediment southwards along the beach"], "The zig-zag process moves material along the shore in the direction of the prevailing wind, causing erosion downdrift where beaches are starved.", "core"],
          ["Why is the Holderness coast one of Europe's fastest-eroding coastlines?", "Its cliffs are made of weak glacial till and boulder clay, and longshore drift removes beach material", ["Its cliffs are made of very hard granite", "It has no waves because it faces east", "Large rivers deposit new sand every day"], "Soft glacial deposits are easily attacked by the sea, and longshore drift moves sediment south, leaving less material to absorb wave energy.", "stretch"],
          ["What was the purpose of the rock groynes built at Mappleton in 1991?", "To trap sediment and widen the beach to protect the village and the B1242 road", ["To create a new harbour for fishing boats", "To produce electricity from wave power", "To stop longshore drift along the whole east coast"], "Groynes hold sediment on the updrift side, protecting Mappleton. However, they starve beaches further south, increasing erosion there.", "stretch"],
          ["Which sequence shows sand dune succession from the beach inland?", "Embryo dune → fore dune → yellow dune → grey dune", ["Grey dune → yellow dune → fore dune → embryo dune", "Fore dune → embryo dune → grey dune → yellow dune", "Yellow dune → grey dune → embryo dune → fore dune"], "As dunes age, salt-tolerant plants such as marram grass stabilise them, soil develops and biodiversity increases, producing mature grey dunes.", "core"],
          ["What is the difference between a spit and a bar?", "A spit extends partway across a bay; a bar completely closes off the bay from the sea", ["A spit connects an island to the mainland; a bar links two islands", "A bar is made of hard rock; a spit is made of concrete", "A bar is eroded by longshore drift; a spit is deposited by glaciers"], "Both are depositional landforms. A bar grows right across a bay, often trapping a lagoon behind it, while a spit ends in open water.", "foundation"],
          ["Why is managed retreat often controversial?", "It allows seawater to flood farmland or property, which some local people oppose", ["It costs nothing and has no effect on anyone", "It always increases the value of flooded farmland", "It involves building concrete walls along the coast"], "Managed retreat can create valuable saltmarsh and absorb wave energy at lower long-term cost, but communities may lose land, homes or livelihoods.", "core"],
          ["Which statement best explains why hard engineering may be unsustainable in the long term?", "It is expensive to build and maintain and can shift erosion problems to other parts of the coast", ["It always makes beaches wider along the whole coast", "It has no effect on coastal processes", "It is paid for entirely by local residents"], "Sea walls and groynes can protect one place but starve or erode another. They also need costly maintenance, so shoreline management plans consider the whole coast.", "stretch"]
        ]
      },
      {
        id: "gcse-uk-rivers",
        year: 10,
        name: "UK physical landscapes: rivers & glaciation",
        unit: "Physical geography",
        blurb: "Follow UK rivers, calculate discharge and discover glacial landscapes.",
        gen: "geo-discharge",
        facts: [
          ["Long profile", "A graph showing how a river's gradient changes from source to mouth"],
          ["Vertical erosion", "Downward erosion that deepens a river channel or valley"],
          ["Lateral erosion", "Sideways erosion that widens a river channel or valley"],
          ["Hydraulic action", "The force of flowing water forcing air into cracks, causing banks and bed to break away"],
          ["Abrasion", "The scouring and grinding of a river bed and banks by its sediment load"],
          ["Attrition", "The wearing down of transported stones as they collide with each other"],
          ["Saltation", "The bouncing of sand and small pebbles along a river bed"],
          ["Suspension", "Fine silt and clay carried within the flowing water"],
          ["Interlocking spurs", "Alternating ridges of land in the upper course that a river bends around"],
          ["Waterfall", "A steep drop in a river where a band of hard rock overlies softer rock"],
          ["Gorge", "A narrow, steep-sided valley cut by a waterfall retreating upstream"],
          ["Meander", "A bend in a river formed by erosion on the outside and deposition on the inside"],
          ["Thalweg", "The line of fastest flow in a river channel, usually near the outer bend"],
          ["Oxbow lake", "A U-shaped lake formed when the neck of a meander is cut through during a flood"],
          ["Floodplain", "The wide, flat land beside a river that is sometimes covered by floodwater"],
          ["Levee", "A raised bank of sediment beside a river channel, natural or artificial"],
          ["Estuary", "The tidal mouth of a river where fresh water mixes with sea water"],
          ["Hydrograph", "A graph showing river discharge and rainfall over time"],
          ["Lag time", "The delay between peak rainfall and peak river discharge"],
          ["Discharge", "The volume of water passing a point in a river each second"],
          ["U-shaped valley", "A steep-sided, flat-bottomed valley widened and deepened by a glacier"],
          ["Truncated spur", "A ridge cut off into a steep cliff by a glacier eroding the side of a valley"],
          ["Ribbon lake", "A long, narrow lake occupying an over-deepened part of a glacial trough"],
          ["Misfit river", "A small river that flows along the floor of a much larger valley carved by ice"],
          ["Till", "Unsorted rock and clay deposited directly by a glacier"],
          ["Erratic", "A large rock carried by a glacier and left behind in an area of different rock type"]
        ],
        extras: [
          ["Why does a waterfall retreat upstream over time?", "The soft rock beneath the hard cap is undercut, the overhang collapses and the waterfall moves back", ["The river deposits material at the top of the cliff", "The hard rock dissolves faster than the soft rock", "Wave action at the coast pushes the waterfall inland"], "Erosion creates a plunge pool and undercuts the soft rock. The unsupported hard rock collapses, leaving a gorge as the waterfall retreats.", "core"],
          ["Why is the River Tees's upper course steep and narrow?", "It flows over resistant upland rock with high relief, so vertical erosion dominates", ["It is close to the sea and deposits most of its load", "It flows across soft clay and widens quickly", "It is tidal and has a large estuary"], "In the upper course, the gradient is steep and the river has energy to cut downwards, forming V-shaped valleys and interlocking spurs.", "core"],
          ["Which factors would increase a river's flood risk in a drainage basin?", "Deforestation, urbanisation and impermeable rock", ["Afforestation, permeable rock and gentle slopes", "Wetland restoration and flood storage reservoirs", "Low rainfall and high infiltration"], "Removing trees and covering soil with concrete speed runoff, while impermeable rock stops water soaking in. All raise peak discharge.", "foundation"],
          ["What is the difference between hard and soft engineering for flood management?", "Hard engineering uses man-made structures; soft engineering works with natural processes", ["Hard engineering is always cheaper than soft engineering", "Soft engineering only involves building dams", "Hard engineering has no effect on rivers"], "Dams, levees and relief channels are hard engineering. Flood warnings, afforestation, wetland restoration and floodplain zoning are soft engineering.", "foundation"],
          ["Why can channel straightening increase flood risk downstream?", "Water travels faster through the straightened channel and raises peak discharge downstream", ["It stores water in wetlands for months", "It slows the river and encourages deposition", "It reduces the total amount of rain in the basin"], "Straightening speeds flow through a town, but that energy transfers downstream, where peak flows arrive sooner and can be higher.", "stretch"],
          ["On a flood hydrograph, what does a steeper rising limb usually indicate?", "The river level is rising quickly as water reaches the channel fast", ["The river has stopped flowing", "Rainfall has not yet begun", "The basin is storing water very slowly"], "A steep rising limb and short lag time show rapid runoff, typical of steep, urbanised or impermeable basins.", "stretch"],
          ["Which statement about the River Thames flood management is correct?", "The Thames Barrier and flood defences protect London from tidal and river flooding", ["The Thames Barrier generates hydroelectric power for London", "The Thames has no flood defences because it never floods", "The Thames flows north into the River Severn"], "The Thames Barrier spans the river downstream of central London. It closes during high tides and storm surges to protect the city.", "core"],
          ["Why are flood warnings often more effective than levees alone in reducing flood damage?", "Warnings help people protect property and evacuate before flooding, even if defences fail", ["Warnings stop rivers from flooding at all", "Warnings are physical walls that hold back water", "Warnings increase the amount of rain that soaks into the ground"], "Flood defences reduce the chance of flooding, but warnings save lives and reduce damage by giving people time to act.", "core"],
          ["Which landform is a long, narrow lake on the floor of a glacial valley?", "Ribbon lake", ["Oxbow lake", "Levee", "Spit"], "Ribbon lakes form in over-deepened sections of glacial troughs, for example Windermere in the Lake District.", "core"],
          ["Why does a misfit river look too small for its valley?", "The broad valley was carved by a glacier, while the river is only a small stream left after the ice melted", ["The river carved the valley in a single flood", "The valley was widened by longshore drift", "The river used to be much larger because of deforestation"], "After glaciation, meltwater streams are far smaller than the ice that shaped the steep-sided trough.", "stretch"]
        ]
      },
      /* ───────────────────────── YEAR 11 ───────────────────────── */
      {
        id: "gcse-urban-issues",
        year: 11,
        name: "Urban issues & challenges",
        unit: "Human geography",
        blurb: "Compare fast-growing Lagos with regenerating London and plan sustainable cities.",
        facts: [
          ["Megacity", "A city with more than 10 million inhabitants"],
          ["Primate city", "A city that is far larger and more economically dominant than any other city in its country"],
          ["Rural-urban migration", "Movement of people from the countryside to towns and cities"],
          ["Squatter settlement", "Illegal or informal housing built without permission and often lacking basic services"],
          ["Sanitation", "Systems for providing clean water and safely removing human waste"],
          ["Traffic congestion", "Heavy slow-moving traffic caused by too many vehicles for the road space"],
          ["Social deprivation", "The lack of opportunities and services that people need for a decent quality of life"],
          ["Brownfield site", "Previously developed land in a city that can be reused"],
          ["Greenfield site", "Undeveloped countryside land proposed for building"],
          ["Urban regeneration", "Reinvestment and improvement of a declining urban area"],
          ["Gentrification", "In-migration of wealthier residents and businesses that changes a poorer urban area"],
          ["Sustainable urban living", "Designing cities to meet today's needs without harming future generations"],
          ["Integrated transport system", "Different transport types such as buses, trains and cycling linked so journeys are easy"],
          ["Congestion charge", "A fee charged to drivers entering a busy city zone at certain times"],
          ["Green belt", "Protected land around a city where development is strictly controlled"],
          ["Slum upgrading", "Projects that improve informal settlements with services, secure tenure and better housing"]
        ],
        extras: [
          ["Why has Lagos grown so rapidly?", "Natural increase and rural-urban migration driven by jobs and services have expanded the city", ["The government forced most rural people to move there", "The city has very low birth rates and no migration", "Oil drilling has emptied the surrounding countryside"], "Lagos is Nigeria's largest city and economic hub. High birth rates and migration from poorer rural areas have produced rapid population growth.", "core"],
          ["Which challenge is most commonly linked to rapid urban growth in Lagos?", "Traffic congestion, inadequate sanitation and the spread of informal settlements", ["An excess of empty, affordable formal housing", "A shortage of young workers", "Too few people living in the city"], "Infrastructure has not kept pace with population. Gridlock, waste, flooding and overcrowded housing are serious issues.", "foundation"],
          ["Which of these is an example of urban regeneration in London?", "The redevelopment of Stratford around the Queen Elizabeth Olympic Park after 2012", ["Building new houses on protected green belt land", "Closing the Elizabeth line to reduce transport", "Banning all new businesses from inner London"], "The London 2012 Olympics triggered regeneration in Stratford, including new homes, transport links, parks and jobs, though housing affordability remains a concern.", "core"],
          ["What is the main aim of London's Ultra Low Emission Zone (ULEZ)?", "To cut air pollution by charging high-emission vehicles to drive in the zone", ["To increase the number of cars in central London", "To reduce the price of petrol across the UK", "To protect green belt land from development"], "The ULEZ charges vehicles that do not meet emissions standards, encouraging cleaner vehicles and public transport to improve air quality.", "stretch"],
          ["Which characteristics are typical of Freiburg's Vauban district as a sustainable urban area?", "Car-reduced streets, energy-efficient homes and good tram and cycle links", ["Wide motorways through every neighbourhood", "Homes designed only for coal heating", "No public transport or cycle paths"], "Vauban is known for low-energy housing, solar energy, car-sharing and strong walking, cycling and tram links.", "stretch"],
          ["What is gentrification?", "The arrival of wealthier residents and businesses that upgrades an area but can raise prices and displace poorer people", ["The construction of informal housing on city edges", "The decline of a city centre into derelict land", "The movement of factories from cities to rural areas"], "Gentrification can bring improved housing and services, but rising rents and house prices can push existing lower-income residents out.", "core"],
          ["What is the main advantage of integrated transport systems?", "Passengers can switch easily between buses, trains, walking and cycling using joined-up routes and tickets", ["They reduce the need for public transport", "They encourage every commuter to drive alone", "They make road congestion worse by adding more cars"], "Integrated systems make public transport easier to use, which can reduce congestion, pollution and journey times.", "foundation"],
          ["Which strategy best helps a rapidly growing city manage waste sustainably?", "Expanding recycling, composting and waste-to-energy while reducing landfill", ["Burying all waste in open dumps near homes", "Burning waste in the streets", "Shipping all waste to another country"], "A sustainable city reduces waste at source, recycles and composts, and treats remaining waste safely. This cuts pollution and landfill use.", "core"]
        ]
      },
      {
        id: "gcse-economic-world",
        year: 11,
        name: "The changing economic world",
        unit: "Human geography",
        blurb: "Shrink the development gap and explore how economies change over time.",
        facts: [
          ["Development gap", "The difference in levels of development and wealth between countries and regions"],
          ["Newly emerging economy", "A country whose economy is growing quickly and becoming more industrialised, such as Nigeria or India"],
          ["Gross national income", "The total income earned by a country's residents and businesses, including overseas earnings"],
          ["GNI per capita", "Gross national income divided by the number of people in a country"],
          ["Purchasing power parity", "An adjustment that compares currencies by the cost of a standard basket of goods"],
          ["Human Development Index", "A composite index from 0 to 1 combining income, education and life expectancy"],
          ["Demographic dividend", "Economic growth potential from a large share of young people of working age"],
          ["Primary sector", "Jobs that extract natural resources, such as farming, mining and fishing"],
          ["Secondary sector", "Jobs that process or manufacture raw materials into products"],
          ["Tertiary sector", "Jobs that provide services, such as retail, health, education and finance"],
          ["Quaternary sector", "Jobs involving knowledge, research, information technology and consultancy"],
          ["Post-industrial economy", "An economy where manufacturing has declined and services and knowledge industries dominate"],
          ["Deindustrialisation", "The long-term decline in manufacturing employment and output"],
          ["Global shift", "The movement of manufacturing from HICs to lower-cost countries"],
          ["Multiplier effect", "The way new investment creates jobs and income that generate further spending and jobs"],
          ["Mass tourism", "Large numbers of visitors travelling to the same popular destinations"],
          ["Intermediate technology", "Small-scale, affordable and easy-to-maintain technology suited to local needs"],
          ["Fair trade", "Trade that aims to give producers a fair, stable price and better working conditions"],
          ["Debt relief", "Cancelling or reducing a country's debt so it can spend more on development"],
          ["Microfinance", "Small loans and financial services for people who cannot use mainstream banks"],
          ["Infrastructure", "Basic facilities such as roads, power, water and communications that support the economy"]
        ],
        extras: [
          ["Why is Nigeria classified as a newly emerging economy?", "It has rapid economic growth, a large and growing population and a diversifying economy beyond oil", ["It has the highest GNI per capita in the world", "It has no natural resources or cities", "Its economy is shrinking every year"], "Nigeria is an NEE: an economy moving from low-income to middle-income status, with oil, agriculture, services and technology all contributing.", "core"],
          ["Which change in employment structure is typical as a country develops?", "A shift from primary to secondary and then to tertiary and quaternary jobs", ["A shift from quaternary to primary jobs only", "A complete end to farming and manufacturing", "No change in the types of jobs people do"], "The Clark–Fisher model describes how employment shifts from farming and mining to manufacturing, then services and knowledge work as incomes rise.", "core"],
          ["How does the multiplier effect work when a new factory opens in a town?", "Factory jobs create income; workers spend it locally, supporting more businesses and jobs", ["The factory pays taxes that reduce all local incomes", "Workers leave the town so local shops close", "New jobs reduce the number of services in the area"], "New investment creates direct jobs, then indirect jobs in shops, transport and services as workers spend their wages locally.", "core"],
          ["Which of these is a disadvantage of mass tourism for a destination such as Jamaica?", "Congestion, seasonal low-paid work and pressure on water and waste services", ["Guaranteed year-round jobs with high wages for everyone", "No environmental impact because tourists stay in hotels", "A complete end to local fishing and farming"], "Tourism brings income and jobs, but mass tourism can cause environmental damage, crowded roads, rising prices and seasonal, low-paid employment.", "stretch"],
          ["How can community tourism reduce the negative impacts of mass tourism in Kenya?", "It involves local people in running small-scale, culturally respectful trips that keep more money in the community", ["It builds large all-inclusive resorts owned by foreign firms", "It encourages visitors to stay inside coaches and avoid local people", "It bans local people from working in tourism"], "Community tourism spreads benefits to local households and gives visitors a more authentic experience, while reducing pressure on wildlife and resources.", "core"],
          ["What is microfinance?", "Small loans and financial services for people who cannot use mainstream banks", ["Large government loans for building airports", "Taxes charged on imported goods", "A type of foreign aid given directly to governments"], "Microfinance can help people start small businesses, especially women in low-income communities, though interest rates vary.", "core"],
          ["Why is intermediate technology well suited to rural areas in low-income countries?", "It is cheap, uses local materials and can be maintained by local people", ["It requires highly specialised foreign engineers", "It is always large-scale and energy-intensive", "It depends on imported spare parts from HICs"], "Intermediate technology, such as solar pumps, biogas plants and improved stoves, is designed to be affordable, repairable and locally appropriate.", "core"],
          ["What is the north–south divide in the UK?", "The economic gap between the relatively wealthier south-east and parts of the north and Midlands", ["A physical wall between Scotland and England", "The boundary between the UK and France", "A gap in rainfall between north and south"], "London and the south-east attract more investment and high-value jobs. Deindustrialisation has hit some northern and Midlands towns harder.", "stretch"]
        ]
      },
      {
        id: "gcse-resource-management",
        year: 11,
        name: "Resource management",
        unit: "Human geography",
        blurb: "Balance water, energy and food supplies for growing populations and a warmer world.",
        gen: "geo-resource-maths",
        facts: [
          ["Resource management", "The careful planning and control of how resources such as water, energy and food are used"],
          ["Resource security", "Reliable access to enough resources to meet a population's needs"],
          ["Water stress", "When demand for water approaches or exceeds the available supply"],
          ["Water transfer", "Moving water by pipeline or canal from a surplus region to a deficit region"],
          ["Desalination", "Removing salt from sea water to produce fresh water"],
          ["Aquifer", "A permeable rock layer that stores and transmits groundwater"],
          ["Water recycling", "Treating waste water so it can be reused for purposes such as irrigation or industry"],
          ["Energy mix", "The combination of different energy sources a country uses"],
          ["Energy security", "Having reliable and affordable access to energy supplies"],
          ["Renewable energy", "Energy from sources that are naturally replenished, such as wind, solar, hydro and biomass"],
          ["Fracking", "Extracting shale gas by pumping water, sand and chemicals underground at high pressure"],
          ["Solar farm", "A large array of solar panels that converts sunlight into electricity"],
          ["Food miles", "The distance food travels from where it is produced to where it is consumed"],
          ["Agribusiness", "Large-scale, industrial farming run with business methods"],
          ["Food security", "Having reliable access to enough safe, nutritious and affordable food"],
          ["Water footprint", "The volume of fresh water used to produce the goods and services people consume"]
        ],
        extras: [
          ["Why is the UK's south-east facing water stress while Scotland has a water surplus?", "The south-east has lower rainfall, higher population and high demand; Scotland has high rainfall and lower population", ["The south-east has no rivers and Scotland has no rain", "Scotland uses all its water for farming and has none left", "The south-east receives water from the Sahara"], "Water availability depends on rainfall, population and demand. The south-east's dry, densely populated, farmed and urbanised landscape creates a deficit risk.", "core"],
          ["Which UK water transfer scheme supplies Birmingham from mid-Wales?", "The Elan Valley reservoirs", ["The Kielder Water scheme", "The Thames Barrier", "The Three Gorges scheme"], "The Elan Valley scheme in Wales transfers water to Birmingham. Kielder Water supplies north-east England.", "stretch"],
          ["What is China's South–North Water Transfer Project designed to do?", "Move water from the wet south to the dry, populated north through canals and pipelines", ["Move water from north to south for hydroelectric power", "Desalinate sea water for Shanghai", "Pump groundwater from the Gobi Desert"], "The project links the Yangtze basin with the Yellow River and northern cities, but it is costly and can affect ecosystems and communities.", "stretch"],
          ["Why is desalination mainly used in wealthy, dry coastal countries?", "It produces fresh water reliably but needs a lot of energy, money and coastal infrastructure", ["It is the cheapest way to get water anywhere", "It works best in cold, landlocked countries", "It uses no energy at all"], "Desalination plants such as those in Saudi Arabia and Israel provide reliable supply but are expensive and energy-intensive, often using fossil fuels.", "core"],
          ["Which pair are renewable energy sources?", "Offshore wind and solar photovoltaic panels", ["Natural gas and coal", "Nuclear fission and oil", "Shale gas and lignite"], "Wind and solar are naturally replenished and produce no direct carbon dioxide when generating electricity. Nuclear is low-carbon but uses a finite fuel.", "foundation"],
          ["Why can fracking be controversial?", "It can use large amounts of water, cause earth tremors and risk contaminating groundwater", ["It produces no energy at all", "It only works in countries with no electricity demand", "It reduces the amount of water used by industry"], "Fracking can increase gas supply and jobs, but opponents raise concerns about water use, tremors, pollution and continued fossil fuel dependence.", "core"],
          ["What is the difference between food miles and food security?", "Food miles measure transport distance; food security means reliable access to enough nutritious food", ["Food miles measure calories; food security measures rainfall", "They mean exactly the same thing", "Food security only applies to imported food"], "Food miles describe how far food travels. Food security is about whether people can reliably obtain enough safe, affordable and nutritious food.", "core"],
          ["How can buying seasonal, locally grown food reduce a household's environmental impact?", "It cuts transport emissions and can reduce energy used in heated greenhouses", ["It increases food miles and refrigeration", "It guarantees the food is organic", "It stops the need for farming altogether"], "Local, seasonal produce often travels less and needs less artificial heating or storage, lowering its carbon footprint. What people eat matters too.", "core"]
        ]
      },
      {
        id: "gcse-fieldwork-skills",
        year: 11,
        name: "Fieldwork & geographical skills",
        unit: "Geographical skills",
        blurb: "Choose the right methods, crunch statistics and evaluate your own enquiry.",
        gen: "geo-fieldwork-stats2",
        facts: [
          ["Geographical enquiry", "A structured investigation that asks a question, collects data and reaches evidence-based conclusions"],
          ["Sampling frame", "The list or map of all possible sites or people from which a sample is taken"],
          ["Systematic sampling", "Collecting data at set intervals along a transect or across a grid"],
          ["Opportunity sampling", "Sampling whoever or whatever is available at the time and place"],
          ["Transect", "A line across an area along which data are collected to show change"],
          ["Environmental Quality Index", "A numerical score built from several recorded indicators of an environment's quality"],
          ["Likert scale", "A scale from strongly agree to strongly disagree used to measure attitudes"],
          ["Quantitative data", "Data expressed as numbers that can be analysed statistically"],
          ["Qualitative data", "Non-numerical data such as interviews, sketches, photographs or field notes"],
          ["Median", "The middle value when data are ranked in order"],
          ["Mode", "The value that occurs most frequently in a data set"],
          ["Range", "The difference between the largest and smallest values"],
          ["Interquartile range", "The spread of the middle 50% of data, found by subtracting the lower quartile from the upper quartile"],
          ["Anomaly", "A value that does not fit the pattern and may need to be checked or explained"],
          ["Spearman's rank correlation coefficient", "A statistical test that measures the strength of a relationship between two ranked variables, from +1 to −1"],
          ["Scatter graph", "A graph plotting two variables to show whether they are correlated"],
          ["GIS", "A computer system that stores, analyses and displays geographical data by location"],
          ["Evaluation", "A critical review of a study's methods, accuracy, limitations and possible improvements"]
        ],
        extras: [
          ["What is the main purpose of a sampling frame?", "To identify all possible sites or people so the sample can be chosen fairly", ["To record the final results in a table", "To replace the need for a hypothesis", "To measure the distance between two points"], "A sampling frame is the list or map of the whole population being studied. A good frame allows a representative sample.", "core"],
          ["Why might opportunity sampling produce biased results?", "It selects whoever is present at the time, which may not represent the wider population", ["It chooses sites at random using a number generator", "It uses too many data points", "It always includes every group in proportion"], "Opportunity sampling is quick and easy, but the people or places available at that moment may be unrepresentative.", "stretch"],
          ["Which graph is best for showing whether river velocity increases downstream?", "A scatter graph with distance downstream on the x-axis and velocity on the y-axis", ["A pie chart of rock types", "A radar chart of five questionnaire answers", "A located symbol map of rainfall"], "A scatter graph shows the relationship between two numerical variables. A line of best fit can reveal a positive or negative correlation.", "core"],
          ["A box plot shows a lower quartile of 12 and an upper quartile of 28. What is the interquartile range?", "16", ["40", "8", "28"], "Interquartile range = upper quartile − lower quartile = 28 − 12 = 16.", "foundation"],
          ["What does a Spearman's rank result of +0.85 show?", "A strong positive correlation between the two ranked variables", ["A weak negative correlation", "No relationship at all", "A calculation error, because the value must be below 0.5"], "Spearman's rank ranges from −1 to +1. Values near +1 indicate a strong positive relationship; values near −1 indicate a strong negative one.", "stretch"],
          ["Why should fieldwork include a risk assessment?", "To identify hazards and plan controls before starting data collection", ["To make the results more biased", "To replace the need for sampling", "To calculate the mean of the data"], "A risk assessment identifies dangers such as traffic, tides, steep slopes and weather, and sets out how to reduce them.", "foundation"],
          ["How can GIS help a coastal management decision?", "It can overlay cliff geology, settlement and wave data to compare options for a stretch of coast", ["It physically builds sea walls along the coast", "It replaces the need for any fieldwork or data", "It predicts earthquakes with complete certainty"], "GIS layers and analyses spatial data, helping planners see patterns and trade-offs, such as which homes are at risk from erosion.", "core"],
          ["In an investigation, what is the difference between reliability and accuracy?", "Reliability is about consistent repeatable results; accuracy is about how close a measurement is to the true value", ["Reliability applies only to maps; accuracy applies only to interviews", "They mean exactly the same thing", "Accuracy means repeating a test many times"], "A measurement can be consistently wrong (reliable but inaccurate), for example if a tape measure is mislabelled. Calibration improves accuracy; repeats improve reliability.", "stretch"]
        ]
      },
      {
        id: "gcse-issue-evaluation",
        year: 11,
        name: "Issue evaluation & sustainable futures",
        unit: "Geographical skills",
        blurb: "Weigh up evidence, hear every stakeholder and justify a sustainable decision.",
        facts: [
          ["Issue evaluation", "Using a range of geographical evidence to reach a justified decision about a real-world proposal"],
          ["Stakeholder", "A person or group with an interest in, or affected by, a decision or development"],
          ["Sustainability", "Meeting today's needs without compromising the ability of future generations to meet theirs"],
          ["Sustainable Development Goals", "Seventeen global goals adopted by the United Nations in 2015 to end poverty and protect the planet by 2030"],
          ["Cost-benefit analysis", "Weighing the advantages and disadvantages of a proposal, including money, people and environment"],
          ["Environmental impact assessment", "A formal study of how a proposed project could affect the environment before approval"],
          ["Resilience", "The ability of a community or system to resist, cope with and recover from hazards or change"],
          ["Circular economy", "An economic model that keeps materials in use through reuse, repair and recycling"],
          ["Carbon neutrality", "Achieving net zero carbon dioxide emissions by balancing emissions with removals or offsets"],
          ["Ecotourism", "Low-impact travel that protects nature and benefits local communities"],
          ["Food security", "Reliable access to enough safe, affordable and nutritious food"],
          ["Water security", "Reliable access to clean water in sufficient quantities"],
          ["Energy security", "Reliable, affordable access to energy from diverse sources"],
          ["Green belt", "Land around a city where building is restricted to prevent urban sprawl"],
          ["Tipping point", "A threshold beyond which a change becomes self-sustaining or hard to reverse"],
          ["Precautionary principle", "Taking action to prevent harm even when full scientific certainty is not yet available"],
          ["Resource curse", "The tendency for resource-rich countries to suffer slow development, conflict or corruption"]
        ],
        extras: [
          ["A council proposes building 2,000 new homes on green belt land next to a town. Which group is a stakeholder with a likely concern about traffic?", "Local commuters and residents who use the surrounding roads", ["People who have never visited the town", "Construction companies that own no land nearby", "Tourists who visit a different region"], "Stakeholders are people or groups affected by a decision. Commuters and nearby residents would experience extra traffic if roads are not upgraded.", "foundation"],
          ["What is the main purpose of an environmental impact assessment for a new dam?", "To identify likely environmental effects and suggest ways to reduce harm before the project is approved", ["To guarantee the dam will have no environmental effects", "To calculate the exact cost of the dam's concrete", "To replace consultation with local communities"], "An EIA studies ecosystems, water flow, wildlife and communities. It informs planning conditions, though it cannot remove all impacts.", "core"],
          ["Which decision best reflects the precautionary principle in a coastal flood scheme?", "Acting to protect vulnerable homes even though future sea-level rise is uncertain", ["Waiting until after a flood before doing any research", "Ignoring all scientific evidence about sea-level rise", "Building homes in the most exposed location because it is cheap"], "The precautionary principle says that uncertainty is not a reason to delay action when there is a risk of serious harm.", "core"],
          ["Which example best shows a circular economy approach to plastic waste?", "Designing bottles that can be refilled, repaired or fully recycled into new bottles", ["Burying plastic bottles in landfill", "Burning plastic bottles in open pits", "Making single-use bottles that cannot be recycled"], "A circular economy keeps materials in use for as long as possible, rather than taking, making and throwing away.", "foundation"],
          ["What does it mean if a community is resilient to flooding?", "It can prepare for, cope with and recover quickly from flooding", ["It never experiences any flooding", "It relies only on emergency help from abroad", "It ignores flood warnings"], "Resilience combines protection, planning, insurance, strong emergency services and social networks so people can bounce back.", "core"],
          ["Why can a resource-rich country still experience the resource curse?", "Oil or mineral wealth can lead to corruption, conflict and an economy that neglects other industries", ["It always has a high HDI because it has resources", "Resource wealth makes a country immune to price falls", "All citizens automatically become wealthier when oil is found"], "The resource curse describes how weak institutions and dependence on one valuable export can bring inequality, corruption and conflict rather than broad development.", "stretch"],
          ["Which evidence would be most useful for judging whether a new wind farm is a good idea?", "Wind speed data, wildlife surveys, local energy demand and views from residents", ["A single social media post supporting the plan", "Only the company's advertising leaflet", "The weather forecast for one day"], "Issue evaluation needs a range of reliable evidence: physical data, environmental surveys, economic costs and stakeholder opinions. One source is not enough.", "stretch"],
          ["What does the UN Sustainable Development Goals framework aim to achieve by 2030?", "End poverty, protect the planet and ensure prosperity for all", ["Replace all national laws with one global law", "Increase carbon emissions in every country", "Build a single city for the whole world"], "The 17 SDGs balance economic, social and environmental goals, such as No Poverty, Quality Education and Climate Action.", "core"]
        ]
      }

    ]
  });

  /* Generators are registered below. */
  /* ─────────────── Skills and data generators ─────────────── */
  function fmtNum(v) {
    return Number.isInteger(v) ? String(v) : String(H_round(v, 2));
  }
  function H_round(value, dp) {
    const f = Math.pow(10, dp == null ? 2 : dp);
    return Math.round((Number(value) + Number.EPSILON) * f) / f;
  }
  function pickSets(rng, list, count) {
    return rng.shuffle(list).slice(0, count);
  }

  RB.registerGenerator("geo-grid-scale", function (rng, H) {
    const out = [];
    let made = 0;
    let guard = 0;
    while (made < 6 && guard < 200) {
      guard++;
      const e = rng.int(10, 78);
      const n = rng.int(10, 78);
      if (e === n) continue;
      const correct = `${e}${n}`;
      const wrongs = [`${n}${e}`, `${e}${n + 1}`, `${e + 1}${n}`];
      const uniq = new Set([correct, ...wrongs]);
      if (uniq.size < 4) continue;
      if (out.some((q) => q.q.includes(`easting line ${e} and northing line ${n}`))) continue;
      out.push(H.mcq(
        `A location lies inside the grid square with easting line ${e} and northing line ${n}. What is its four-figure grid reference?`,
        correct,
        wrongs,
        `Read eastings first, then northings: ${e}${n}.`,
        { diff: "core" }
      ));
      made++;
    }
    pickSets(rng, [2, 3, 4, 5, 6, 7, 8, 9, 10, 12], 5).forEach(function (cm) {
      const km = cm / 2;
      const wrongs = [`${fmtNum(cm)} km`, `${fmtNum(cm * 2)} km`, `${fmtNum(cm / 4)} km`];
      out.push(H.mcq(
        `On a 1:50,000 map, two points are ${cm} cm apart. What is the real distance between them?`,
        `${fmtNum(km)} km`,
        wrongs,
        `At 1:50,000, 1 cm represents 0.5 km. ${cm} × 0.5 = ${fmtNum(km)} km.`,
        { diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-weather-stats", function (rng, H) {
    const out = [];
    const seasonal = [-6, -5, -3, 0, 3, 6, 8, 7, 5, 2, 0, -3];
    const usedTemps = new Set();
    const usedRain = new Set();
    let guard = 0;
    while (out.length < 10 && guard < 100) {
      guard++;
      const base = rng.int(7, 12);
      const amp = rng.int(4, 7);
      const temps = seasonal.map((v) => Math.round(base + (v * amp) / 6));
      const tempKey = temps.join(",");
      if (!usedTemps.has(tempKey)) {
        usedTemps.add(tempKey);
        const max = Math.max.apply(null, temps);
        const min = Math.min.apply(null, temps);
        out.push(H.input(
          `A weather station records these monthly temperatures (°C) from January to December: ${temps.join(", ")}. What is the annual temperature range in °C?`,
          max - min,
          `Annual range = highest monthly temperature − lowest monthly temperature = ${max} − ${min} = ${max - min} °C.`,
          { tolerance: 0.01, diff: "core" }
        ));
      }
      const rain = Array.from({ length: 12 }, () => rng.int(4, 18) * 5);
      const rainKey = rain.join(",");
      if (!usedRain.has(rainKey)) {
        usedRain.add(rainKey);
        const total = rain.reduce((a, b) => a + b, 0);
        out.push(H.input(
          `A weather station records these monthly rainfall totals (mm) from January to December: ${rain.join(", ")}. What is the total annual rainfall in mm?`,
          total,
          `Add the 12 monthly totals: ${rain.join(" + ")} = ${total} mm.`,
          { tolerance: 0.01, diff: "core" }
        ));
      }
    }
    return out.slice(0, 10);
  });

  RB.registerGenerator("geo-river-maths", function (rng, H) {
    const out = [];
    const rivers = [
      [8, 2, 1.5], [10, 3, 2], [12, 2.5, 1.2], [6, 1.5, 0.8], [15, 2, 1.4], [9, 2.5, 1.6]
    ];
    pickSets(rng, rivers, 6).forEach(function (r) {
      const w = r[0], d = r[1], v = r[2];
      const area = H.round(w * d, 2);
      const q = H.round(area * v, 2);
      out.push(H.input(
        `A river channel has a rectangular cross-section ${w} m wide and ${d} m deep. The water flows at ${v} m/s. What is the discharge in m³/s?`,
        q,
        `Cross-sectional area = ${w} × ${d} = ${area} m². Discharge = area × velocity = ${area} × ${v} = ${fmtNum(q)} m³/s.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    const storms = [[40, 10], [36, 9], [50, 20], [32, 12], [60, 15], [44, 22]];
    pickSets(rng, storms, 4).forEach(function (s) {
      const rain = s[0], runoff = s[1];
      const pct = H.round((runoff / rain) * 100, 2);
      out.push(H.input(
        `In a storm, ${rain} mm of rain falls on a drainage basin. Measurements show that ${runoff} mm becomes quick runoff. What percentage of the rainfall becomes quick runoff?`,
        pct,
        `Percentage runoff = (${runoff} ÷ ${rain}) × 100 = ${fmtNum(pct)}%.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-coasts-maths", function (rng, H) {
    const out = [];
    const waveSets = [[24, 2], [30, 3], [45, 5], [50, 2], [42, 3], [28, 4], [60, 4]];
    pickSets(rng, waveSets, 5).forEach(function (s) {
      const waves = s[0], mins = s[1];
      const freq = H.round(waves / mins, 2);
      out.push(H.input(
        `${waves} waves pass a fixed point on the coast in ${mins} minutes. What is the wave frequency in waves per minute?`,
        freq,
        `Wave frequency = number of waves ÷ time = ${waves} ÷ ${mins} = ${fmtNum(freq)} waves per minute.`,
        { tolerance: 0.01, diff: "core" }
      ));
    });
    const retreatSets = [[30, 50], [24, 40], [15, 30], [42, 60], [18, 45], [36, 80], [10, 25]];
    pickSets(rng, retreatSets, 5).forEach(function (s) {
      const metres = s[0], years = s[1];
      const rate = H.round(metres / years, 3);
      out.push(H.input(
        `A cliff retreats ${metres} m inland over ${years} years. What is the average rate of cliff retreat in metres per year?`,
        rate,
        `Average retreat rate = ${metres} m ÷ ${years} years = ${fmtNum(rate)} m per year.`,
        { tolerance: 0.005, diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-development-maths", function (rng, H) {
    const out = [];
    const gdpSets = [[360, 40], [450, 50], [240, 30], [600, 40], [560, 40], [720, 60], [280, 40]];
    pickSets(rng, gdpSets, 5).forEach(function (s) {
      const gdp = s[0], pop = s[1];
      const perCapita = (gdp / pop) * 1000;
      out.push(H.input(
        `A country has a GDP of $${gdp} billion and a population of ${pop} million. What is its GDP per capita in dollars?`,
        perCapita,
        `GDP per capita = $${gdp} billion ÷ ${pop} million = $${perCapita.toLocaleString("en-GB")} per person.`,
        { tolerance: 0.01, diff: "core" }
      ));
    });
    const naturalSets = [[34, 11], [42, 15], [28, 9], [39, 13], [45, 16], [26, 8]];
    pickSets(rng, naturalSets, 4).forEach(function (s) {
      const cbr = s[0], cdr = s[1];
      out.push(H.input(
        `A country has a birth rate of ${cbr} and a death rate of ${cdr} per 1,000 people. What is its natural increase per 1,000?`,
        cbr - cdr,
        `Natural increase = birth rate − death rate = ${cbr} − ${cdr} = ${cbr - cdr} per 1,000 people per year.`,
        { tolerance: 0.01, diff: "foundation" }
      ));
    });
    const povertySets = [[5, 25], [9, 45], [4, 25], [6, 40], [8, 50], [12, 60]];
    pickSets(rng, povertySets, 4).forEach(function (s) {
      const poor = s[0], total = s[1];
      const pct = (poor / total) * 100;
      out.push(H.input(
        `In a country of ${total} million people, ${poor} million live below the national poverty line. What percentage of the population lives below the line?`,
        pct,
        `Percentage = (${poor} ÷ ${total}) × 100 = ${fmtNum(pct)}%.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-urban-maths", function (rng, H) {
    const out = [];
    const urbanSets = [[36, 45], [48, 60], [27, 45], [39, 60], [52, 65], [42, 60], [56, 80], [33, 55]];
    pickSets(rng, urbanSets, 5).forEach(function (s) {
      const urban = s[0], total = s[1];
      const pct = H.round((urban / total) * 100, 2);
      out.push(H.input(
        `A country has ${total} million people, of whom ${urban} million live in towns and cities. What percentage of the population is urban?`,
        pct,
        `Urban percentage = (${urban} ÷ ${total}) × 100 = ${fmtNum(pct)}%.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    const densitySets = [[45, 300000], [60, 240000], [27, 90000], [18, 120000], [35, 140000], [48, 160000], [72, 180000]];
    pickSets(rng, densitySets, 5).forEach(function (s) {
      const people = s[0], area = s[1];
      const density = Math.round((people * 1000000) / area);
      out.push(H.input(
        `A region has ${people} million people and an area of ${area.toLocaleString("en-GB")} km². What is its population density in people per km²?`,
        density,
        `Population density = ${people} million ÷ ${area.toLocaleString("en-GB")} km² = ${density.toLocaleString("en-GB")} people per km².`,
        { tolerance: 0.5, diff: "core" }
      ));
    });
    const naturalSets = [[28, 9], [34, 12], [22, 7], [31, 11], [40, 14], [25, 10]];
    pickSets(rng, naturalSets, 4).forEach(function (s) {
      const cbr = s[0], cdr = s[1];
      out.push(H.input(
        `A city region has a birth rate of ${cbr} and a death rate of ${cdr} per 1,000 people. What is its natural increase per 1,000?`,
        cbr - cdr,
        `Natural increase = ${cbr} − ${cdr} = ${cbr - cdr} per 1,000 people per year.`,
        { tolerance: 0.01, diff: "foundation" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-water-maths", function (rng, H) {
    const out = [];
    const reservoirSets = [[90, 3], [100, 4], [84, 3.5], [72, 2.4], [96, 3.2], [110, 4.4], [150, 5]];
    pickSets(rng, reservoirSets, 5).forEach(function (s) {
      const volume = s[0], daily = s[1];
      const days = H.round(volume / daily, 1);
      out.push(H.input(
        `A reservoir holds ${volume} million litres of water. The town it supplies uses ${daily} million litres per day. How many days will the reservoir last?`,
        days,
        `Days of supply = ${volume} ÷ ${daily} = ${fmtNum(days)} days.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    const savingSets = [[200, 150], [250, 200], [300, 240], [500, 450], [160, 120], [400, 300]];
    pickSets(rng, savingSets, 5).forEach(function (s) {
      const oldUse = s[0], newUse = s[1];
      const pct = H.round(((oldUse - newUse) / oldUse) * 100, 2);
      out.push(H.input(
        `A household used ${oldUse} litres of water a day. After fitting a water-saving shower head, it uses ${newUse} litres a day. By what percentage did water use fall?`,
        pct,
        `Saving = ${oldUse} − ${newUse} = ${oldUse - newUse} litres. Percentage saved = (${oldUse - newUse} ÷ ${oldUse}) × 100 = ${fmtNum(pct)}%.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    const perPersonSets = [[12, 60], [15, 50], [18, 90], [10, 40], [14, 70], [24, 80], [21, 70]];
    pickSets(rng, perPersonSets, 4).forEach(function (s) {
      const millionLitres = s[0], thousandPeople = s[1];
      const perPerson = Math.round((millionLitres * 1000000) / (thousandPeople * 1000));
      out.push(H.input(
        `A town of ${thousandPeople},000 people is supplied with ${millionLitres} million litres of water per day. How many litres per person per day is that?`,
        perPerson,
        `Daily supply = ${millionLitres} million litres. Supply per person = ${millionLitres * 1000000} ÷ ${thousandPeople * 1000} = ${perPerson} litres per person per day.`,
        { tolerance: 0.5, diff: "stretch" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-climate-maths", function (rng, H) {
    const out = [];
    const perCapitaSets = [[500, 50], [360, 60], [420, 70], [240, 40], [480, 60], [210, 30], [640, 80]];
    pickSets(rng, perCapitaSets, 5).forEach(function (s) {
      const total = s[0], pop = s[1];
      const perPerson = H.round(total / pop, 2);
      out.push(H.input(
        `A country emits ${total} million tonnes of carbon dioxide in a year and has a population of ${pop} million. What are its emissions per person in tonnes?`,
        perPerson,
        `Emissions per person = ${total} million tonnes ÷ ${pop} million people = ${fmtNum(perPerson)} tonnes per person.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    const cutSets = [[80, 60], [120, 90], [50, 40], [200, 150], [150, 120], [60, 45], [90, 72]];
    pickSets(rng, cutSets, 5).forEach(function (s) {
      const oldE = s[0], newE = s[1];
      const pct = H.round(((oldE - newE) / oldE) * 100, 2);
      out.push(H.input(
        `A country's carbon emissions fall from ${oldE} million tonnes to ${newE} million tonnes. What is the percentage reduction?`,
        pct,
        `Reduction = ${oldE} − ${newE} = ${oldE - newE} million tonnes. Percentage reduction = (${oldE - newE} ÷ ${oldE}) × 100 = ${fmtNum(pct)}%.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    const footSets = [[20, 15], [40, 25], [16, 25], [30, 20], [24, 25], [50, 10]];
    pickSets(rng, footSets, 4).forEach(function (s) {
      const footprint = s[0], cut = s[1];
      const remaining = H.round(footprint * (1 - cut / 100), 2);
      out.push(H.input(
        `A household's carbon footprint is ${footprint} tonnes a year. It cuts this by ${cut}%. How many tonnes does it produce now?`,
        remaining,
        `Cut = ${cut}% of ${footprint} = ${fmtNum((footprint * cut) / 100)} tonnes. Remaining footprint = ${footprint} − ${fmtNum((footprint * cut) / 100)} = ${fmtNum(remaining)} tonnes.`,
        { tolerance: 0.05, diff: "foundation" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-population-maths", function (rng, H) {
    const out = [];
    const densitySets = [[45, 300000], [60, 240000], [27, 90000], [18, 120000], [35, 140000], [48, 160000], [72, 180000]];
    pickSets(rng, densitySets, 5).forEach(function (s) {
      const people = s[0], area = s[1];
      const density = Math.round((people * 1000000) / area);
      out.push(H.input(
        `A country has ${people} million people and an area of ${area.toLocaleString("en-GB")} km². What is its population density in people per km²?`,
        density,
        `Population density = ${people} million ÷ ${area.toLocaleString("en-GB")} km² = ${density.toLocaleString("en-GB")} people per km².`,
        { tolerance: 0.5, diff: "core" }
      ));
    });
    const naturalSets = [[28, 9], [34, 12], [22, 7], [31, 11], [40, 14], [25, 10]];
    pickSets(rng, naturalSets, 5).forEach(function (s) {
      const cbr = s[0], cdr = s[1];
      out.push(H.input(
        `A country has a birth rate of ${cbr} and a death rate of ${cdr} per 1,000 people. What is its rate of natural increase per 1,000?`,
        cbr - cdr,
        `Natural increase = birth rate − death rate = ${cbr} − ${cdr} = ${cbr - cdr} per 1,000 people per year.`,
        { tolerance: 0.01, diff: "foundation" }
      ));
    });
    const migrationSets = [[850000, 600000], [320000, 480000], [1200000, 900000], [540000, 610000], [760000, 410000], [400000, 550000]];
    pickSets(rng, migrationSets, 4).forEach(function (s) {
      const imm = s[0], emi = s[1];
      out.push(H.input(
        `A country records ${imm.toLocaleString("en-GB")} immigrants and ${emi.toLocaleString("en-GB")} emigrants in a year. What is its net migration? Use a negative number if more people left than arrived.`,
        imm - emi,
        `Net migration = immigrants − emigrants = ${imm.toLocaleString("en-GB")} − ${emi.toLocaleString("en-GB")} = ${(imm - emi).toLocaleString("en-GB")}.`,
        { tolerance: 0.5, diff: "core" }
      ));
    });
    const depSets = [[12000, 30000], [15000, 25000], [9000, 36000], [14000, 28000], [21000, 30000]];
    pickSets(rng, depSets, 4).forEach(function (s) {
      const dependants = s[0], workers = s[1];
      const ratio = H.round((dependants / workers) * 100, 1);
      out.push(H.input(
        `In a town, ${dependants.toLocaleString("en-GB")} people are under 16 or over 64, and ${workers.toLocaleString("en-GB")} people are aged 16–64. What is the dependency ratio per 100 working-age people?`,
        ratio,
        `Dependency ratio = (dependants ÷ working-age people) × 100 = (${dependants.toLocaleString("en-GB")} ÷ ${workers.toLocaleString("en-GB")}) × 100 = ${fmtNum(ratio)} per 100.`,
        { tolerance: 0.05, diff: "stretch" }
      ));
    });
    return out;
  });

  const NUMBER_WORDS = { 8: "eight", 10: "ten" };

  RB.registerGenerator("geo-fieldwork-stats", function (rng, H) {
    const out = [];
    const sets = [
      { name: "litter items per quadrat", values: [3, 5, 4, 7, 5, 9, 3, 4] },
      { name: "vehicles passing per five minutes", values: [12, 15, 12, 18, 20, 12, 10, 13] },
      { name: "pebble sizes in centimetres", values: [4, 6, 5, 7, 8, 4, 6, 9, 5, 6] },
      { name: "environmental quality scores out of 10", values: [7, 6, 8, 5, 7, 9, 7, 3] }
    ];
    sets.forEach(function (set) {
      const v = set.values;
      const n = v.length;
      const sorted = v.slice().sort((a, b) => a - b);
      const sum = v.reduce((a, b) => a + b, 0);
      const mean = H.round(sum / n, 2);
      const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      const range = sorted[n - 1] - sorted[0];
      const counts = {};
      v.forEach((x) => { counts[x] = (counts[x] || 0) + 1; });
      const maxCount = Math.max.apply(null, Object.values(counts));
      const modes = Object.keys(counts).filter((k) => counts[k] === maxCount).map(Number);
      const intro = `A geography student records these ${set.name} at ${NUMBER_WORDS[n] || n} sample sites: ${v.join(", ")}.`;
      out.push(H.input(
        `${intro} What is the mean? Give your answer to 1 decimal place if needed.`,
        mean,
        `Mean = total of all values ÷ number of values = ${sum} ÷ ${n} = ${fmtNum(mean)}.`,
        { tolerance: 0.05, diff: "core" }
      ));
      out.push(H.input(
        `${intro} What is the median?`,
        median,
        `Put the values in order: ${sorted.join(", ")}. With ${n} values, the median is the middle value: ${fmtNum(median)}.`,
        { tolerance: 0.01, diff: "core" }
      ));
      out.push(H.input(
        `${intro} What is the range?`,
        range,
        `Range = highest value − lowest value = ${sorted[n - 1]} − ${sorted[0]} = ${range}.`,
        { tolerance: 0.01, diff: "foundation" }
      ));
      if (modes.length === 1) {
        out.push(H.input(
          `${intro} What is the mode?`,
          modes[0],
          `The mode is the value that appears most often. ${modes[0]} appears ${maxCount} times, more than any other value.`,
          { tolerance: 0.01, diff: "foundation" }
        ));
      }
    });
    return out;
  });

  RB.registerGenerator("geo-discharge", function (rng, H) {
    const out = [];
    const rivers = [[14, 3, 1.8], [9, 2.5, 1.2], [18, 2, 1.5], [7.5, 2, 0.8], [11, 4, 2.2], [16, 2.5, 1.4], [20, 3, 2.4]];
    pickSets(rng, rivers, 6).forEach(function (r) {
      const w = r[0], d = r[1], v = r[2];
      const area = H.round(w * d, 2);
      const q = H.round(area * v, 2);
      out.push(H.input(
        `A river has a rectangular channel ${w} m wide and ${d} m deep. The mean velocity of the water is ${v} m/s. Calculate the discharge in m³/s.`,
        q,
        `Cross-sectional area = ${w} × ${d} = ${fmtNum(area)} m². Discharge = area × velocity = ${fmtNum(area)} × ${v} = ${fmtNum(q)} m³/s.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    const storms = [[48, 12], [35, 14], [64, 16], [45, 18], [72, 27], [56, 14]];
    pickSets(rng, storms, 4).forEach(function (s) {
      const rain = s[0], runoff = s[1];
      const pct = H.round((runoff / rain) * 100, 2);
      out.push(H.input(
        `During a storm, ${rain} mm of rain falls on a drainage basin. The storm hydrograph shows that ${runoff} mm becomes quick runoff. What percentage of the rainfall becomes quick runoff?`,
        pct,
        `Percentage runoff = (${runoff} ÷ ${rain}) × 100 = ${fmtNum(pct)}%.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-resource-maths", function (rng, H) {
    const out = [];
    const supplySets = [[12, 60], [15, 50], [18, 90], [10, 40], [14, 70], [24, 80], [21, 70]];
    pickSets(rng, supplySets, 5).forEach(function (s) {
      const millionLitres = s[0], thousandPeople = s[1];
      const perPerson = Math.round((millionLitres * 1000000) / (thousandPeople * 1000));
      out.push(H.input(
        `A town of ${thousandPeople},000 people receives ${millionLitres} million litres of water per day. How many litres per person per day is that?`,
        perPerson,
        `Daily supply = ${millionLitres} million litres. Supply per person = ${millionLitres * 1000000} ÷ ${thousandPeople * 1000} = ${perPerson} litres per person per day.`,
        { tolerance: 0.5, diff: "core" }
      ));
    });
    const energySets = [[480, 300], [800, 480], [600, 150], [750, 300], [900, 450], [400, 140], [640, 400]];
    pickSets(rng, energySets, 5).forEach(function (s) {
      const total = s[0], renewable = s[1];
      const pct = H.round((renewable / total) * 100, 2);
      out.push(H.input(
        `A country generates ${total} TWh of electricity in a year, of which ${renewable} TWh comes from renewable sources. What percentage of its electricity is renewable?`,
        pct,
        `Renewable share = (${renewable} ÷ ${total}) × 100 = ${fmtNum(pct)}%.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    const leakSets = [2, 3, 1.5, 5, 0.5, 4, 2.5];
    pickSets(rng, leakSets, 4).forEach(function (rate) {
      const perDay = H.round(rate * 60 * 24, 2);
      out.push(H.input(
        `A leaking tap wastes ${rate} litres of water per minute. How many litres does it waste in one day?`,
        perDay,
        `Minutes in a day = 24 × 60 = 1,440. Water wasted = ${rate} × 1,440 = ${fmtNum(perDay)} litres per day.`,
        { tolerance: 0.05, diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("geo-fieldwork-stats2", function (rng, H) {
    const out = [];
    pickSets(rng, [[12, 28], [18, 42], [9, 25], [24, 60], [15, 39], [30, 70]], 4).forEach(function (s) {
      const q1 = s[0], q3 = s[1];
      out.push(H.input(
        `A box plot for river velocity shows a lower quartile of ${q1} cm/s and an upper quartile of ${q3} cm/s. What is the interquartile range?`,
        q3 - q1,
        `Interquartile range = upper quartile − lower quartile = ${q3} − ${q1} = ${q3 - q1} cm/s.`,
        { tolerance: 0.01, diff: "core" }
      ));
    });
    const changeSets = [[40, 50], [80, 60], [200, 250], [150, 180], [120, 90], [250, 300], [160, 200]];
    pickSets(rng, changeSets, 4).forEach(function (s) {
      const oldV = s[0], newV = s[1];
      const pct = H.round(((newV - oldV) / oldV) * 100, 2);
      out.push(H.input(
        `A beach survey counted ${oldV} pebbles in a quadrat one year and ${newV} pebbles in the same quadrat the next year. What is the percentage change? Use a positive number for an increase and a negative number for a decrease.`,
        pct,
        `Change = ${newV} − ${oldV} = ${newV - oldV}. Percentage change = (${newV - oldV} ÷ ${oldV}) × 100 = ${fmtNum(pct)}%.`,
        { tolerance: 0.05, diff: "stretch" }
      ));
    });
    const datasets = [
      { name: "litter counts per quadrat", values: [6, 8, 7, 9, 8, 10, 8, 8] },
      { name: "traffic counts per five minutes", values: [5, 7, 6, 8, 6, 9, 6, 5] },
      { name: "sound levels in decibels", values: [51, 52, 55, 53, 52, 54, 53, 54] },
      { name: "environmental quality scores", values: [3, 5, 4, 7, 6, 8, 5, 6, 4, 8] }
    ];
    datasets.forEach(function (set) {
      const v = set.values;
      const n = v.length;
      const sorted = v.slice().sort((a, b) => a - b);
      const sum = v.reduce((a, b) => a + b, 0);
      const mean = H.round(sum / n, 2);
      const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      const range = sorted[n - 1] - sorted[0];
      const counts = {};
      v.forEach((x) => { counts[x] = (counts[x] || 0) + 1; });
      const maxCount = Math.max.apply(null, Object.values(counts));
      const modes = Object.keys(counts).filter((k) => counts[k] === maxCount).map(Number);
      const intro = `A student records these ${set.name} at ${NUMBER_WORDS[n] || n} sites: ${v.join(", ")}.`;
      out.push(H.input(
        `${intro} Calculate the mean. Give your answer to 1 decimal place if needed.`,
        mean,
        `Mean = total ÷ number of values = ${sum} ÷ ${n} = ${fmtNum(mean)}.`,
        { tolerance: 0.05, diff: "core" }
      ));
      out.push(H.input(
        `${intro} Calculate the median.`,
        median,
        `Ordered values: ${sorted.join(", ")}. With ${n} values, the median is ${fmtNum(median)}.`,
        { tolerance: 0.01, diff: "core" }
      ));
      out.push(H.input(
        `${intro} Calculate the range.`,
        range,
        `Range = highest − lowest = ${sorted[n - 1]} − ${sorted[0]} = ${range}.`,
        { tolerance: 0.01, diff: "foundation" }
      ));
      if (modes.length === 1) {
        out.push(H.input(
          `${intro} Identify the mode.`,
          modes[0],
          `The mode is the most frequent value. ${modes[0]} occurs ${maxCount} times.`,
          { tolerance: 0.01, diff: "foundation" }
        ));
      }
    });
    return out;
  });
})();
