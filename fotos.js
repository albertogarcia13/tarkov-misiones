// Que fotos de la wiki corresponden a cada punto del mapa, emparejadas a mano con los pies de foto (31-12-2026).
// Clave: id del objetivo, o id@Mapa si cambia segun el mapa. Valor: nombres de archivo de la wiki.
// Si empieza por "?", el punto es una de esas fotos, pero no se sabe cual.
const FOTOS_PUNTO = {
  // Easy Money - Part 1 (PvP y temporada, y PvE)
  '6606b709f7ce34bb26221cab': ["?", "EasyMoneyPart1CustomsBeds1.png", "EasyMoneyPart1CustomsBeds2.png"],
  '6834145ebc1f443d7603c8ab': ["?", "EasyMoneyPart1CustomsBeds1.png", "EasyMoneyPart1CustomsBeds2.png"],
  // Saving the Mole
  '6575a64d3fc09bdfb38b713d': ["Scientist's Office.png"],
  '6575a62a62028c6d5cb43cb7': ["Terragroup Scientist.png"],
  '65817fbbb454159976c91917': ["?", "Saving the mole hard drive location.png", "Saving the mole hard drive location 2.png", "Saving the mole hard drive location 3.png"],
  // First in Line
  '65732ac3c67dcd96adffa3c7': ["Ground Zero Emercom Station.png"],
  // Shooting Cans
  '657333fee3fbaa77d3b5cd7c': ["Shooting Cans Utyos.png"],
  '6573340403f471fb2bb12df1': ["Shooting Cans AGS.png"],
  // Population Census
  '639135d89444fb141f4e6eeb': ["?", "Spawn1.png", "PopulationCensusThirdOfficeRightLampDesk.png", "Populationcensus3spawn.png", "PopCenDiary1.png", "PopulationCensusLastOfficeLeftDeskSpawn.png", "Spawn2.png", "PopulationCensusSecondFloorUnderFallenShelf.png", "PopCens 5th Spawn.png"],
  // All Is Revealed
  '669fb6c859bdae826f7325d4': ["All Is Revealed Tank Container 28.png", "All Is Revealed Sample.png"],
  // Health Care Privacy - Part 2
  '5a68760f86f7743cc55d8709': ["Inside West wing room 306.png", "HealthCarePrivacyPart2Docs.png"],
  // Health Care Privacy - Part 3
  '5a68776786f774759f1f55f6': ["The blood sample.png"],
  '5a68770f86f774747d4b0d8b': ["The car by the lake.png"],
  // Ice Cream Cones
  '5a3fbe3a86f77414422e0d9b': ["ZB-014-Bunker.png", "ZB-014-Door.png"],
  // Glory to CPSU
  '64f5aac4b63b74469b6c14c7': ["CPSUPart2Outside.png"],
  '64f5b876a2a5bb727b61c5ad': ["?", "JournalSpawn1.png", "CPSU Part 2.png", "CPSU2 3rd spawn.png", "JournalSpawn2.png"],
  // Beyond the Red Meat
  '64f6a9e6dd44b6417729b535': ["?", "BeyondTheRedMeatSpawn0202.png", "Beyond the Red Meat Part 1 3rd spawn.png", "BeyondTheRedMeatSpawn0102.png", "The Red Meat Part 1 4th spawn close.png"],
  // Chumming
  '5b4796c086f7745877352c2c': ["Chumm micro.png", "Chumm micro2.png"],
  '5b47971086f774587877ad34': ["Cabin2Woods.png", "Chumm woods.png"],
  // Scope the Clearing
  '6a763f75f576e81b8e6b8f67': ["?", "Scope the Clearing Location 1.png", "Scope the Clearing Location 2.png"],
  '6a763f7f1ededcaf200ca692': ["?", "Scope the Clearing Location 1.png", "Scope the Clearing Location 2.png"],
  '6a763f8ad239ab959b01b406': ["Scope the Clearing Location 3.png"],
  // Ease the Move
  '6a7644d7cd5859d2bae67b94': ["?", "Ease the Move Village Location 1.1.png", "Ease the Move Village Location 1.2.png", "Ease the Move Village Location 1.3.png"],
  '6a7644e7e4bd2d87892d3cfb': ["?", "Ease the Move Village Location 2.1.png", "Ease the Move Village Location 2.2.png"],
  '6a7644f49281c8eb4d773659': ["Ease the Move Grotto Location.png"],
  // Fishing Gear
  '5a3ba11786f7742c9d4f5d29': ["FishingGear.png"],
  '5a27d81a86f774472a6e0456': ["FishingGear.png"],
  '5a27d85286f77448d82084e7': ["FishingGear.png"],
  // The Cult
  '5a3ba51d86f7743af1475c3a': ["Priest house.png", "Shorelineinformant.png"],
  // Wet Job - Part 2
  '5a3ba97386f77459df27d10e': ["The house on the island with the weapon box in it.png"],
  '5a281efe86f7745bc42005cc': ["The house on the island with the weapon box in it.png"],
  // Dragnet
  '66a0e692281e56a89b717b7d': ["?", "Dragnet spawn location 1.png", "Dragnet spawn location 4.png", "Dragnet spawn location 2.png", "Dragnet spawn location 3.png"],
  // Every Hunter Knows This
  '66b38e144f2ab7cc530c3fe8': ["EHKT Factory spot.png"],
  '66b38e144f2ab7cc530c3fea': ["EHKT Customs.png"],
  // The Survivalist Path - Thrifty
  '5d25beca86f77409dd5cdbb3': ["Zb-016 entrance.png", "The survivalist path - Thrifty Crate overview.png"],
  '5d25beeb86f77443fe45765f': ["Zb-016 entrance.png", "The survivalist path - Thrifty Crate overview.png"],
  '5d2deedc86f77459121c3118': ["ZB-014-Bunker.png", "The survivalist path - Thrifty Crate overview2.png"],
  '5d2defc586f774591510e6b9': ["ZB-014-Bunker.png", "The survivalist path - Thrifty Crate overview2.png"],
  // Chemical - Part 3
  '597a15b386f774799e5cd152': ["?", "Syringe with a chemical Location.png", "Chemical Pt 3 Syringe Spawn.png", "Syringe with a chemical Location2.png"],
  // Big Customer
  '5a3fbec386f77413bd5fc20a': ["Depot-building customs.png"],
  '5998360886f77456936817f3': ["The van inside the depot-building.png"],
  // Out of Curiosity
  '5a3fc1f286f7744ccc15d643': ["Depot-building customs.png"],
  '5998366886f77455853b2d9f': ["The van inside the depot-building.png"],
  // Chemical - Part 4
  '5a3fbc9586f77459d52a16c4': ["Depot-building customs.png"],
  '59b242ea86f7741e6e0e7a86': ["The van inside the depot-building.png"],
  // Thirsty - Delivery
  '6661a14545909ae2e92ca2d5': ["ThirstyDeliveryWoodsLocation.png"],
  '6661a18a12e8457716d59f5d': ["ThirstyDeliveryCustomsStore.png", "ThirstyDeliveryCustomsLocation.png"],
  '6661a170945719c63f28d9c6': ["ThirstyDeliveryWoodsLocation.png"],
  '6661a1a1b1953d6c96da8f0e': ["ThirstyDeliveryCustomsLocation.png"],
  // Thirsty - Echo
  '66607896f2ea02201517c203': ["?", "ThirstyEchoLocation1.png", "ThirstyEchoLocation2.png", "ThirstyEchoLocation3.png"],
  '6660785fc37356435d193ae4': ["ThirstyEchoRoom.png"],
  // Black Swan
  '669fb647a5be751be095da27': ["?", "HeatExchangers1.png", "HeatExchangers2.png", "HeatExchangers3.png"],
  // Broadcast - Part 1
  '63ac232087413d64ae0ac23c': ["OperatingRoom.png"],
  '626c3158a371ee3a7a3514cc': ["OperatingRoomClose.png"],
  // Watching You
  '63a7d8665199ab1f7d4a7747': ["HotelRoom215Door.png"],
  '639136fa9444fb141f4e6eef': ["?", "RecordingsFlashSpawn1.png", "RecordingsFlashSpawn2.png"],
  // Dandies
  '657356c410becd24bc776f55': ["?", "Dandies Stash 1.png", "Dandies Stash 2.png"],
  '657356d0a95a1e7e1a8d8d99': ["?", "Dandies Stash 1.png", "Dandies Stash 2.png"],
  // Break the Deal
  '675c14f54662a2fae349dbb9': ["Break the Deal spot 4.png"],
  '675c152299549b5b62094f06': ["Break the Deal spot 2.png"],
  '675c153ae96d38136d02f670': ["Break the Deal spot 1.png"],
  '67604476b1ae3717835ccaed': ["Break the Deal spot 3.png"],
  // Nothing Fishy About This
  '65802b627b44fa5e1463889a': ["Nothing Fishy About This Location.png"],
  // Audit
  '638fd070202cd55bee01ca11': ["Audit2ndFloorOffice.png", "AuditFolderLocation.png"],
  // Spa Tour - Part 2
  '5a0317da86f77451cb427295': ["Firstshorelineheli.png"],
  '5a0325f286f7744384509230': ["Secondshorelineheli.png"],
  // Broadcast - Part 2
  '63a7d99804d3dc28a52a2106': ["BroadCast2CamLoc.png", "BroadCast2Cam.png"],
  // Minute of Fame
  '667a958eb30fe2e2938a6387': ["?", "MinuteOfFame Location3.png", "MinuteOfFame Location4.png", "MinuteOfFame Location2.png", "MinuteOfFame Location5.png", "MinuteOfFame Location7.png", "MinuteOfFame Location9.png", "MinuteOfFame Location8.png", "MinuteOfFame Location1.png", "MinuteOfFame Location6.png"],
  // Quality Standard
  '6672e47f25ab92726912c3e5': ["Quality Standard Yellow Dome.png", "Quality Standard Yellow Dome Spawn.png"],
  // Airmail
  '6672edebec0c3e2ad7d4e489': ["AirmailFlareMap.png"],
  // Viewer
  '66d07fa69d373d977f437fe0': ["ViewerFactoryLocation.png"],
  '667bf8370849ce7edf2b124e': ["ViewerWoodsLocationOverview.png", "ViewerWoodsLocation.png"],
  '667bf840981b1c594af358ce': ["Lighthouse.png"],
  // Proper Comeback
  '667442da875be5fb415df535': ["ViewerWoodsLocationOverview.png", "ViewerWoodsLocation.png"],
  '6682873d755938fa4cb73073': ["Lighthouse.png"],
  '66d080533a3c33d823a3477d': ["ViewerFactoryLocation.png"],
  // Key to the City
  '6679884cef969161e3e9d64d': ["?", "TarkovCitySouvenirKeyDisplayCase1.png", "TarkovCitySouvenirKeyBehindBook.png", "TarkovCitySouvenirKeyExhibit.png", "TarkovCitySouvenirKeyDisplayCase4.png", "TarkovCitySouvenirKeyShelf.png", "TarkovCitySouvenirKeyTable.png", "TarkovCitySouvenirKeyBookShelf.png"],
  // Serious Allegations
  '667571ad6889d3af44af7be2': ["?", "SA house1-2.png", "SA house2.png", "SA house3.png", "SA house4.png", "SA house5.png", "SA house6.png", "SA Rock13.png"],
  // Signal - Part 3
  '5ac7a7bf86f774132252a524': ["Signal2.png"],
  '5ac7a83b86f774665012340b': ["Signal1.png"],
  '5ac7a8d386f7741321499e3c': ["Signal3.png"],
  // The Huntsman Path - Administrator
  '6a45208043b8d7604d00b8d9': ["TheHuntsmanPathAdministratorMapUSEC.png"],
  '6a45208043b8d7604d00b8d7': ["TheHuntsmanPathAdministratorMapUSEC.png"],
  '63aaccae87413d64ae079631': ["TheHuntsmanPathAdministratorMapBEAR.png"],
  '639285879444fb141f4e6f25': ["TheHuntsmanPathAdministratorMapBEAR.png"],
  // Reserve
  '5d8a05d086f77410b4225d10': ["ReserveQuestWarehouse.png", "Reservquest2.png"],
  // Glory to CPSU - Part 1
  '63a7db4a3e491955e65fb88b': ["CPSUHallway.png", "CPSUApartment.png"],
  // The Hermit
  '63ac22351b5c95746621ddc4': ["Hermit spawn.png"],
  '61904e76f62c89219a56e04c': ["Hermit spawn.png", "Letter beneath door of stash.png"],
  // Broadcast - Part 3
  '63ac22b8f627f540861d1b2d': ["Broadcast part 3,1.png", "Broadcast part 3,2.png"],
  // Broadcast - Part 5
  '64ee9a979878a0569d6ec8cb': ["Mysterious key room door.png", "Mysterious key room.png"],
  '64ee9b5a1a5f313cb144bf87': ["Mysterious key room.png"],
  // Broadcast - Part 4
  '63a7d6d61f06d111271f5aeb': ["FactoryMarkedRoomDoor.png", "FactoryMarkedRoomInside2.png"],
  // Lost Contact
  '63ac0c99f83fd608393890bf': ["LostContactDeadBodies.png"],
  // Colleagues
  '5edab7d3cc183c769d778bc5': ["2020-0.png"],
  '5edab8890880da21347b3826': ["17-11.png"],
  '5edab8e216d985118871ba18': ["18-39.png"],
  // Health Care Privacy - Part 5
  '5a6879be86f774284429b1bb': ["The breach room.png"],
  '5a687a1c86f7745f2152168c': ["The breach room.png"],
  // Revision - Lighthouse
  '61952308aa0f643f9a0ae20f': ["?", "Revision2BRDMWestWater.png", "Revision2BRDMNorthWater.png", "Revision2BRDMUNCheckpoint.png"],
  '61952325aa0f643f9a0ae212': ["?", "Revision2StrykerLighthouse.png", "Revision2StrykerUphill.png", "Revision2StrykerSeaside.png"],
  // Tracker
  '5a2819c886f77460ba564f38': ["Inside Room 108 in East wing of the Resort.png"],
  '5a3ba76486f7744d39436da2': ["CargoXPt3 Guide.png"],
  '6a5cd1942858d1ede4317068': ["CargoXPt3Hole.png"],
  // Revision - Reserve
  '6087d553d79a2b4e943482bf': ["Revision 5.png"],
  '60882695949eb1096c454fcd': ["Revision 2.png"],
  '608826f3949eb1096c454fd0': ["Revision 1.png"],
  '6088274a82e40b3c727fd164': ["Revision 3.png"],
  '6086c8ed1b0bb8063d5babb7': ["Revision 5.png"],
  '608826d0a3994358a0751cfc': ["Revision 2.png"],
  '60882714c18cfa2a4e2afe59': ["Revision 1.png"],
  '60882779d241f77b8a49785d': ["Revision 3.png"],
  // Wet Job - Part 3
  '5a3baa2586f7745b791b72fa': ["WetJobPart3QuestLocation.png"],
  '6a5de9b9fee6abb95244f018': ["WetJobPart3QuestLocation.png"],
  // Cargo X - Part 3
  '5a3ba7db86f7744f0e568c9c': ["CargoXPt3Hole.png"],
  // Wet Job - Part 4
  '5a28221e86f7741d5b719624': ["WetJob4OfficeLocation2.png", "Sliderkey flash drive location.png"],
  // No Place for Renegades
  '608bffeee0cc9c2d4d2ccb29': ["UndergroundCommandAreMap.png"],
  // Easy Job
  '63ac1e0a87413d64ae0ac233': ["EasyJobHeliPic.png"],
  '6179b804bca27a099552e057': ["EasyJobHeliPic.png"],
  '6a32a392e606f585c978ef38': ["EasyJob2Map.png"],
  // The Bunker
  '5ee8eecc0b4ef7326256c660': ["Bunker Part 1 Guide 1.png"],
  '6a5f419a91369c05ae763827': ["HermeticDoorExample.png"],
  '6a5f419cca7ba5dbb6dfec49': ["HermeticDoorExample.png"],
  '6a5f419eae9bbeb8ca0c46d0': ["HermeticDoorExample.png"],
  '6a5f41a021f78bafb63c3d47': ["HermeticDoorExample.png"],
  '6a5f41bf54a91e0d977db806': ["HermeticDoorExample.png"],
  // The Bunker - Part 2
  '5ee8ec5ed72d953f5d2aabd1': ["HermeticDoorExample.png"],
  '5ee8ecd75eb3205dae135d17': ["HermeticDoorExample.png"],
  '5ee8ed18d72d953f5d2aabd4': ["HermeticDoorExample.png"],
  '5ee8eddde932d53763761b2c': ["HermeticDoorExample.png"],
  '5ee8edf1500391756d7498a7': ["HermeticDoorExample.png"],
  // Easy Job - Part 2
  '617bd94c5a52d2390a2630c7': ["EasyJob2Map.png"],
  // Missing Cargo
  '61a00eff2d708d41a34f19b4': ["MissingCargoChalet.png", "MissingCargoDocuments.png"],
  '63ac1a941b5c95746621ddb2': ["MissingCargoHeli.png"],
  // Irresistible
  '671a5941cb557f8656561a12': ["21ws outside.jpg", "IrresistibleQuestStolenCase.png"],
  // Classified Technologies
  '60929ad46342771d851b827a': ["Experience Exchange - Package Location.png"],
  // Is This a Reference?
  '66d9cbb67b491f9d5304f6eb': ["ITARWireBody.png"],
  '66d9cbb67b491f9d5304f6e9': ["ITARPizzaLover.png"],
  '66dacf2a88c7001436a67390': ["ITARScaryHole.png"],
  '66d9cbb67b491f9d5304f6ea': ["ITARBurnedGirl.png"],
  '66dad1d7811532f53e472c13': ["ITARDieHardGuy.png"],
  '66dad1d941756590432b0eaa': ["ITARJokeForProgrammers.png"],
  '66dad1dbb16caebe0e214d89': ["ITARChairs.png"],
  '66dad1ddec53b0df3b10a1b9': ["ITARFriendWilson.png"],
  '66dad1de93c8fcffd5790d89': ["ITARKindledPlace.png"],
  '66dad1e0703b718902451ee4': ["ITARWelcomeSign.png"],
  '66dad1e21e7ef28d17a69a93': ["ITARMegagenius.png"],
  '66dad1e607181e2f78a3a0a2': ["ITARConscriptsTask.png"],
  '66dad1e843a718561db0fdd3': ["ITARChairRiddle.png"],
  '66dad1ebc5c8e6cd26dd1d31': ["ITARTankVideogame.png"],
  '66dad1edbc4fdd0c6eb38c5e': ["ITARBucketHead.png"],
  '66dad1f00e049ac7abb6d801': ["ITARAnvil34.png"],
  '66dad1f22edc2103eb176de8': ["ITARDevelopersNightmare.png"],
  '66db1f8d7539f4b4eb640aff': ["ITARFirefighterBooks.png"],
  '66db1f8f564045697071d934': ["ITARValveTechnicians.png"],
  '66db1f928d59a9fe511dfc25': ["ITARRussianBeauty.png"],
  '66db1f94a147d9840ec0dfba': ["ITARConspiracyTheorist.png"],
  '66db1f98b8e22a92437fe5c6': ["ITARMagicSchool.png"],
  '66db1f9b4f7bf01d937eb150': ["ITARStrategyGames.png"],
  '66db1ff798d52a5a8e4ed1f8': ["ITARStairwaySkies.png"],
  '66debf2b9e4ce2ef233ee5b7': ["ITARBearCar.png"],
  '66debf2e1e254957b82711ff': ["ITARUpsidedownChair.png"],
  '66debf30802386a45d0adb60': ["ITARNotSoLonelyBathroom.png"],
  // Surplus Goods
  '6092942fb0f07c6ea1246e3a': ["SurplusGoodsGarage.png", "Surplus goods 2.png"],
  // Back Door
  '608a94101a66564e74191fc3': ["D2 Extract.png"],
  '6a4e6a3ee26b316718da2390': ["D2 Switch.png"],
  // Offensive Reconnaissance
  '67dbe0f532ff08bfa13237a8': ["The Labyrinth Transit Door.png", "The Labyrinth Transit.png"],
  // This Tape Sucks
  '67a0de6954c67082e9148328': ["Labryrinth torture room.png"],
  '67a0de84e8e35296a13500c8': ["?", "This Tape Sucks Spawn 1.png", "This Tape Sucks Spawn 2.png", "This Tape Sucks Spawn 3.png", "This Tape Sucks Spawn 4.png"],
  // Confidential Info
  '67a0dd7a2519959b187db47f': ["?", "Confidential Info Spawn 1.png", "Confidential Info Spawn 2.png", "Confidential Info Spawn 3.png", "Confidential Info Spawn 4.png", "Confidential Info Spawn 5.png", "Confidential Info Spawn 6.png"],
  // Hypotheses Testing
  '67dbe16ece16a02860ed9d33': ["Labryrinth missile area map.png"],
  // Keeper's Word
  '67a0e4df8cddbe2df31dd1d9': ["Keepers Word location 1.png"],
  '67a0e4e399e34c9ffcdc6e00': ["Keepers Word location 2.png"],
  '67a0e4e64cb065811d95c6d9': ["Keepers Word location 3.png"],
  // Audiophile
  '63a7d8f404d3dc28a52a2104': ["Apartment10Living2.png"],
  '639135bbc115f907b14700a7': ["?", "Eg pick streets spawn6.png", "Eg pick streets spawn5.png", "Eg pick streets spawn1.png", "Eg pick streets spawn2.png", "EG pick streets spawn3.png", "Eg pick streets spawn8.png", "AudiophileSpawn10.png", "Eg pick streets spawn9.png", "Eg pick streets spawn7.png", "Eg pick streets spawn4.png"],
  // A Fuel Matter
  '60a4dc7e4e734e57d07fb335': ["Tarkovwiki1.png"],
  '60b90232ec7c6f5eb510c195': ["Tarkovwiki3e.png"],
  // To the Light - Trust but Verify
  '6a880bd44001082437c05d53': ["Trust but Verify location.png"],
  // To the Light - Getting Acquainted
  '6391e2f9e705511c8a4a1b85': ["?", "To the Light Getting Acquainted Spawn 3.png", "To the Light Getting Acquainted Spawn 4.png", "To the Light Getting Acquainted Spawn 2.png", "To the Light Getting Acquainted Spawn 1.png"],
  // To the Light - False Call
  '6a8811ef8bf6d40f4d233b16': ["ThirstyDeliveryCustomsStore.png", "False Call Camera Location.png"],
  '6a884c7b2b8b030e6ab462b8': ["CustomsTransitToShoreline.png"],
  // To the Light - The Other Side
  '6a882691ba99684bb7ee794f': ["?", "2019-10-28marked.png", "RBPKPM Entrance.png", "RB-VO.png"],
  '6a8826a6bf5264603897739a': ["?", "FactoryMarkedRoomDoor.png", "Mysterious key room door.png"],
  '6a8826b7496918fb7c186c54': ["Marked Room Door.png"],
  // To the Light - Clip Their Wings
  '6a88159cbdede7eda07cc034': ["Steady Signal 2.png"],
  '6a88198560482e63f34d17de': ["WoodsBrickhouse.png"],
  '6a882f2172a90c8a1ce5a88c': ["TTLClipTheirWingsCustomsConstructionSite.png", "TTLClipTheirWingsCustomsConsutructionSitePlant.png"],
  '6a885119e48c1d77ffbc248d': ["TTLClipTheirWingsHealthResortAdmin.png", "TTLClipTheirWingsHealthResortAdminPlant.png"],
  // House Arrest - Part 2
  '63a7dbefee7b4d0d5507baf8': ["house arrest pt2 wardenbody.png"],
  '63a7dbc31943b749b5021ec3': ["Chek15AptDoor.png"],
  // Gendarmerie - Tickets, Please
  '64e7bd0c6393886f74119f41': ["gendticketspleasemap.png"],
  // Gendarmerie - Mall Cop
  '64e7bc2c5e6d3e61ca2ca097': ["gendmallcopmap.png"],
  // Beneath The Streets
  '66b090f5723e7bbe8b518ca8': ["LabsServerRoom.png"],
  '66b0910951c5294b9d213918': ["Quality Standard Yellow Dome.png"],
  '66b10eef0951e90ec383850b': ["LabsControlRoom.png"],
  // Health Care Privacy - Part 6
  '66a0f391676953651bd8b796': ["Blood1.png"],
  '6a6070549ba7daf0a3ca7ae9': ["SanitarsRoom.png"],
  // Wet Job - Part 5
  '5a2e958d86f77416be092111': ["Placement of the quest item.png", "Pick up item.png"],
  // Bullshit
  '5c0bc32986f7743e4d1002d2': ["BullShitStashingLocation.png"],
  '5c0bc43e86f7744794440ba5': ["BullShitStashingLocation.png"],
  '5c12320586f77437e44bcb15': ["BullShitStashingLocation.png"],
  // Hobby Club
  '68406fd3b614b3db64e6097d': ["?", "Hobby Club Reserve Barrel Location 1.png", "Hobby Club Reserve Barrel Location 2.png", "Hobby Club Reserve Barrel Location 3.png"],
  '684070a1a550c194cf2f833a': ["Hobby Club Customs Dust Cover Location.png"],
  '6840714469caa738cc1225c3': ["Military Checkpoint door.png"],
  '685e95c44b14e68996ad6590': ["Hobby Club Customs Stashing Location.png"],
  '685e95d28ba62d57a3235675': ["Hobby Club Customs Stashing Location.png"],
  '685e95def338135da83ff978': ["Hobby Club Customs Stashing Location.png"],
  '685e95f0ac5f975749f6c1f3': ["Hobby Club Customs Stashing Location.png"],
  // Fair Price - Part 2
  '6841815b3d5e6b08d1f6e474': ["Provide Cover Woods Building.png"],
  '6841814c20c9a6c68800ab79': ["?", "Fair Price Spawn 1.png", "Fair Price Spawn 2.png", "Fair Price Spawn 3.png"],
  // The Secret to Productivity
  '6573382e557ff128bf3da537': ["The Hive Door.png"],
  // A Big Loss
  '5ae9b5bd86f774307c29df37': ["Oli Logistics Door.png", "Database Part 2 Guide.png"],
  // Supplements
  '6a5ab1920a2a6d86771ee14a': ["?", "Supplements Chemcont Location 1.png", "Supplements Chemcont Location 2.png"],
  // Tigr Safari
  '66698a9eddc21e9441645819': ["?", "TigerSafari2.png", "TigerSafari3.png", "TigerSafari1.png"],
  // Road Closed
  '63a7d461f32fa1316250c3d7': ["StreetsConvoyAmbushSpot.png"],
  '63a7d444f32fa1316250c3d5': ["StreetsConvoy.png"],
  // Shaking Up the Teller
  '5968981986f7740d1648df42': ["Bank case location.png"],
  // You've Got Mail
  '6391359b9444fb141f4e6ee7': ["?", "YouveGotMailSpawn01 01.png", "YouveGotMailSpawn01 02.png", "YouveGotMailSpawn01 03.png", "YouveGotMailSpawn02 01.png", "You've Got Mail Spawn1.png", "Youvegotmail 4thspawn.jpeg", "You've Got Mail Spawn2.png", "PostOfficeStorageSpawn.png", "PostOfficeStorageSpawn2.png"],
  // House Arrest
  '63a7d767f32fa1316250c3da': ["HouseArrestCell1Inside.png"],
  '6a5a95f70cfa2d5efcf39d77': ["HotelRoom206Door.png", "DeadDebtor.png"],
  // Work Smarter
  '675c1cf4a757ddd00404f0a6': ["?", "Smuggler's Boat.png", "ZB-1012.png"],
  // Courtesy Visit
  '5d357b6c86f774588d4d7e25': ["Chairman house.png"],
  '5d357b9586f7745b422d653f': ["Fisherman house.png"],
  '5d357bb786f774588d4d7e27': ["Priest house.png"],
  // The Huntsman Path - Angry Watchman
  '5d2733c586f7741dea4f3072': ["DormsMap.png"],
  // Nostalgia
  '5d357e8786f7745b5e66a51a': ["Jaeger Photo Album.png"],
  '5d357e0e86f7745b3f307c56': ["West Wing 303 Door.png"],
  // Rough Tarkov
  '66b38c7bf85b8bf7250f9cb7': ["RoughTarkovSandbags.png", "Woods USEC camp northwest approach mines2.png"],
  '66b38de6a97d8cbafd711846': ["Rough Tarkov Ground Zero Approach2.png"],
  // The Delicious Sausage
  '63a98cfbc31b00242d28a95b': ["TheDeliciousSausageShestyorochka.png"],
  '63a98d24655ec5555b4aa9e7': ["SparjaStoreOutside.png"],
  '63a98d39da7999196148ba3a': ["TheDeliciousSausagePinewoodSparja.png"],
  '63a98d60c0f61a5d8731cd9f': ["TheDeliciousSausageGoshanOutside.png", "TheDeliciousSausageGoshanInside.png"],
  // Provide Viewership
  '675c1c87caddcfa893af10e9': ["Provide Viewership spot 1.png"],
  '676047054c9696a7d071bc08': ["Provide Viewership spot 2.png"],
  '6760470877d1b7790af5de11': ["Provide Viewership spot 3.png"],
  '6760470b7d65f702a6295820': ["Provide Viewership spot 4.png"],
  '675c1c980fd114390c638b89': ["Provide Viewership building.png"],
  // Simple Side Job
  '6745fe81eae30b9fb3bb6166': ["?", "Simple Side Job Spawn 4.png", "Simple Side Job Spawn 3.png", "Simple Side Job Spawn 1.png", "Simple Side Job Spawn 2.png"],
  '6745fe8d48cd7aeda7152b24': ["Scav House.png"],
  // Playing the Market
  '5ac7a4ba86f77409f3423628': ["Blinky-2.png"],
  '5ac7a51a86f774738a4ffc96': ["Bilnky-1.png"],
  // Ill-Wisher
  '5ac5e0fa86f77431c305d243': ["Signal1.png"],
  '6a61fc7472fae1c698d421eb': ["Signal1.png"],
  '5ac5e13586f7746074388f93': ["Signal2.png"],
  '6a61fc76ed2d982d9dea238d': ["Signal2.png"],
  // Surveillance
  '639135e8c115f907b14700ab': ["?", "HDDonPC.png", "HDDUnderDesk2.png", "HDDPizzaBox.png", "HDDUnderDesk.png"],
  // Passion for Ergonomics
  '675c15916580a378dc0f012f': ["?", "Passion for Ergonomics Spawn 1.png", "Passion for Ergonomics Spawn 2.png", "Passion for Ergonomics Spawn 3.png", "Passion for Ergonomics Spawn 4.png"],
  // The Courier
  '60e85b2a26b88043510e0ada': ["The Courier Barrels Location.png"],
  // Steady Signal
  '6578ec473dbd035d04531a92': ["?", "Steady Signal 1.png", "Steady Signal 2.png", "Steady Signal 3.png", "Steady Signal 4.png", "Steady Signal 5.png"],
  // Farming
  '5ac6248586f77416781dd3a3': ["?", "Farm3Closet.png", "Farming part 3.png", "Farm3Copier.png", "Farming3Desk.png"],
  '5ac6240786f77417204ca2b9': ["Customs-Factory1-Outside-3.png"],
  // Introduction
  '63ac18f4972364554162a25c': ["JaegersHuntingStand.png"],
  '5d249a6e86f774791546e952': ["The message benath the Hunting Stand.png"],
  // Corporate Secrets
  '617bf6c70cf4a041de5b3972': ["Data.png"],
  '61951c30aa0f643f9a0ae1b7': ["Reportclose.png"],
  // Inventory Files
  '5ae9b32486f7745bbc72275a': ["Database Part 1 Guide (2).png"],
  '5ae9b36c86f774307c29df04': ["Database Part 1 Guide (1).png"],
  '5ae9b3b186f7745bbc722762': ["IDEA Manifest 1 Outside.png", "Database Part 1 Guide (3).png"],
  // Pathfinder
  '5bb60cbc88a45011a8235cc5': ["InterchangeNorthWestExit.png"],
  '6a60968c58aab7961885e537': ["InterchangeSouthEastExit.png"],
  '6a6096d81284478fd859003a': ["InterchangePowerPlantExit.png"],
  // Fuel Crisis
  '5ae452c086f774336a397578': ["?", "Bloodofwartanker.png", "Bloodofwartanker3.png"],
  '5ae452de86f77450595c4333': ["?", "Bloodofwartanker2.png", "Bloodofwartanker4.png"],
  // Energy Crisis
  '617bf5860cf4a041de5b396b': ["EnergyCrisisTrainyardTanks.png"],
  '61926522b0295324b5484459': ["EnergyCrisisTrainyardTruck.png"],
  '6192653d80c326298126aee1': ["EnergyCrisisEastWaterplantTruck.png"],
  '61926544bb0c712ed42d583c': ["EnergyCrisisOppositeWaterplantTruck.png"],
  // Scout
  '5ac61a8a86f7743a8d663c77': ["FacExit2.png"],
  '5ac61ab986f7746e352cec8c': ["FacExit3.png"],
  '5ac61adf86f774741c1bf096': ["FacExit1.png"],
  '63a865ce1943b749b5021f86': ["FacExit4.png"],
  // Secrets of Polikhim
  '66ab97a5c74ce045d6c32578': ["?", "MarathonSecretsOfPolikhimCustoms1.png", "MarathonSecretsOfPolikhimCustoms2.png", "MarathonSecretsOfPolikhimCustoms3.png", "MarathonSecretsOfPolikhimCustoms4.png", "MarathonSecretsOfPolikhimCustoms5.png", "MarathonSecretsOfPolikhimCustoms6.png"],
  '66ab97d56cb6e3bfd7c79fbc': ["MarathonSecretsOfPolikhimFactory1.png", "MarathonSecretsOfPolikhimFactory2.png"],
  // The Door
  '64ee9df4496db64f9b7a4433': ["Rusted Bloody Key Door.png"],
  '64ee9df4496db64f9b7a4435': ["The Door Camera Location 2.png"],
  '64eea6059878a0569d6ec98b': ["The Door Camera Location 1.png"],
  // Chemistry Closet
  '5f0488c590eea473df674002': ["HealthResortEastWing.jpg"],
  // Hot Delivery
  '5b478c4c86f7744d1a393fac': ["Hot delivery comtac 6b47.png"],
  '5b478c7386f7744d1a393fb1': ["Hot delivery comtac 6b47.png"],
  '5b478cb586f7744d1a393fb5': ["Hot delivery Gzhel.png"],
  // Gratitude
  '5ae9e1c786f77403fb3f9674': ["GratitudeLocation.png", "GrattitudeBarrels.png"],
  '5ae9e2a286f7740de4152a0a': ["GratitudeLocation.png", "GrattitudeBarrels.png"],
  // The Key to Success
  '5ae9c0a686f774703201f143': ["The key to success Book1Store.png", "The key to success Book2.png"],
  '5ae9c0e186f7746419683c5e': ["The key to success Book2Store.png", "The key to success Book1.png"],
  // Minibus
  '5b478d8986f774563c7a4809': ["Minibus1.png"],
  '5b478daf86f7744d1c35339b': ["Minibus2.png"],
  '5b478dca86f7744d190d91c2': ["Minibus3.png"],
  // Informed Means Armed
  '5b47932586f7747cc908b5dd': ["Pier.png"],
  '5b47938086f7747ccc057c22': ["informed means armed overlook.png", "informed means armed placement.png"],
  // The Secret Recipe
  '64f6aafd67e11a7c6206e0d1': ["?", "Beyond the Red Meat Location 1.png", "Beyond the Red Meat Location 2 2.png", "Beyond the Red Meat 2 31.png", "Image (51).png", "Image (52).png", "Beyond the Red Meat 2 42.png"],
  // Golden Swag
  '5979ef4586f77431307dc513': ["Gilded-Zibbo-Location.png"],
  '5979ef7986f77431307dc514': ["Gilded-Zibbo-Location.png"],
  // The Walls Have Eyes
  '669fb5c58c03e61e1a33ddf0': ["WallsHaveEyesPlantLocation1.png"],
  '669fb5c7d5fbaaa7b285e83d': ["WallsHaveEyesPlacement2.png"],
  '669fb5c9d798aa41b9bd60b5': ["WallsHaveEyes3rdPlacement.png"],
  // Big Sale
  '5ae4508386f7741250488337': ["Avokado.png"],
  '5ae450db86f7741250488359': ["Kostin.png"],
  '5ae450ee86f7740f9307859d': ["Trend.png"],
  '5ae4510786f7740fa614399f': ["Dinoclothes.png"],
  '5ae4511d86f7740ffc31ccb5': ["Topbrand.png"],
  // No Swiping
  '65802779963422318339533c@Shoreline': ["No Swiping Map.png"],
  '65802779963422318339533c@Interchange': ["No Swiping Interchange Map.jpg"],
  // Vitamins
  '5b478f6886f774464201225a': ["Vitamins Chemcont Location.png"],
  // Ballet Lover
  '63a7da6f5199ab1f7d4a774a': ["Apartment10Living.png"],
  // Supervisor
  '6a60aab8ada1a08abcaa3649': ["Supervisor Goshan Location.png"],
  '6a60aaba4566667d4c8eefad': ["Supervisor IDEA Location.png"],
  '6a60aabcecee1ccc0876e5e6': ["Supervisor OLI Location.png"],
  // The Extortionist
  '596b44b686f77457cb50ecca': ["Docs 0048-The Extortionist.png"],
  '5a3fbabc86f774231d75afbe': ["The bush where the hidden body is.png"],
  '5a3fbab086f77421593d9bf0': ["The cabin that is opened by the unknown key.png"],
  // Private Club
  '675c37d2da4b531ba8daaadd': ["?", "Private Club Spawn 1.png", "Private Club Spawn 2.png", "Private Club Spawn 3.png", "Private Club Spawn 4.png"],
  // Small Things, Big Help
  '5c10f94386f774227172c574': ["Bow1.png"],
  '5c10f94386f774227172c575': ["Bow3.png"],
  '5c10f94386f774227172c576': ["Bow2.png"],
  // Reserve Expert
  '608bd0a053b9dd01a116f474': ["RB-ORBX door.png"],
  '608bd2465e0ef91ab810f98a': ["RB-OB door1.png"],
  '608bd0c20637f21f9934b6e4': ["Reserve - RB-ORB3 key - door.png"],
  '608bd136c61c4b541b381da3': ["Screenshot 2019-10-29 19.22.44.png"],
  '608bd149f597ad0a33574d74': ["RB-ORB2 door.png"],
  // Pyramid Scheme
  '6a5b8db01dc53f0f3ec7f0d9': ["Pyramid Scheme Location 3.png"],
  // Safe Corridor
  '608ab22755f4ac386d7e7fdc': ["ReserveQuestWarehouse.png", "Safe corridor.png"],
  // I Need More Power
  '5a3ba62786f7742c9d4f5ee9': ["220EastGens.png"],
  '5a3ba65f86f7743af1475f11': ["219WestGens.png"],
  // Cargo X
  '5a28183186f774398675d127': ["Cargo X Pt 1 Laptop Location.png"],
  // Rigged Game
  '5f071a9727cec53d5d24fe3b': ["AnesthesiaxRiggedGameLocation1.png"],
  '5f071ae396d1ae55e476abc4': ["AnesthesiaxRiggedGameLocation2.png"],
  '5f071b2a8ca6db7f3b41215f': ["AnesthesiaxRiggedGameLocation3.png"],
  // Chemical Experiments
  '6a5c10e883a51e292d11b976': ["MarathonSecretsOfPolikhimCustomsMap.png"],
  // One Less Loose End
  '669faeb6a6e02d00c47ad812': ["?", "One Less Loose End Factory Spawn 1.png", "One Less Loose End Factory Spawn 2.png", "One Less Loose End Factory Spawn 3.png", "One Less Loose End Factory Spawn 4.png", "One Less Loose End Factory Spawn 5.png"],
  '669faecceb01bf6324de66c4': ["One Less Loose End Woods Building.png", "One Less Loose End Woods Stashing Spot.png"],
  // Weapons Circulation
  '5a2806e086f774291b084041': ["CheckPointViewToMarkedCircle.png", "Cultists ritual place.png"],
  '5fe0e9ed3f3a7d4169035e8e': ["The second ritual spot in the Woods.png"],
  '5a2806f886f774513d3e69f5': ["Shorelineritualsite.png"],
  // Top Secret
  '63ac19f9de609574d97adf78': ["CommandersOfficeClose.png"],
  '62863b9ae5b4f5010e0d30c8': ["Top Secret Table.jpg", "Top Secret HDD.jpg"],
  // Eagle Eye
  '5a3ba34286f7744eb240406a': ["Firstshorelineuav.png"],
  '5a27ffb186f774192932b3d5': ["Firstshorelineuav.png", "SAS disk in drone.png"],
  '5a294f1686f774340c7b7e4a': ["Secondshorelineuav.png", "SAS disk in drone.png"],
  '5a3ba3b086f7745ab1081101': ["Secondshorelineuav.png"],
  // Master Key
  '5a044a6c86f7747370402d91': ["The bunker by rock passage.png", "Sanatorium Key Location.png"],
  // Your Car Needs a Service
  '639135534b15ca31f76bc318': ["CarDealerOfficeInside.png", "YCNAS Flashdrive location.png"],
  // Revision - Streets of Tarkov
  '63927f14744e452011470816': ["RevisionStreetsStryker1.png"],
  '63927f2d8ba6894d155e77e6': ["RevisionStreetsStryker2.png"],
  '63927f349444fb141f4e6f24': ["RevisionStreetsStryker3.png"],
  // Humanitarian Supplies
  '5a28017786f77452f6318b1b': ["Secondshorelineuntruck.png"],
  '5a3ba47986f7744df8667505': ["Secondshorelineuntruck.png"],
  '5a2801f986f774531b679875': ["Firstshorelineuntruck.png"],
  '5a3ba4ba86f7744df759b1e5': ["Firstshorelineuntruck.png"],
  // Hiking
  '6a667849c90044ddde3e7c26': ["Hiking Map.jpg"],
  // Anesthesia
  '5eda1d6ec586607c09662d54': ["AnesthesiaxRiggedGameLocation1.png"],
  '5eda1da9a58a4c49c74165ee': ["AnesthesiaxRiggedGameLocation2.png"],
  '5eda1dd3317f6066993c1744': ["AnesthesiaxRiggedGameLocation3.png"],
  // Postman Pat - Part 1
  '596895f986f7740d14064722': ["PostmanPatLocation.png", "Postman Pat Letter Location.png"],
  // Background Check
  '5968ec9986f7741ddd6c1012': ["Machinery Key Door.png", "Machinery key inside.png"],
  // Properties All Around
  '6573397ef3f8344c4575cd88': ["Properties All Around Building.png"],
  '6581676e7a18ff402fd23e68': ["?", "Properties All Around Spawn 1.png", "Properties All Around Spawn 2.png", "Properties All Around Spawn 3.png", "Properties All Around Spawn 4.png", "Properties All Around Spawn 5.png", "Properties All Around Spawn 6.png"],
  // Search Mission
  '5fd9fad9c1ce6b1a3b486d03': ["Search Mission Convoy.png"],
  '5fd9fad9c1ce6b1a3b486d05': ["Search mission camp.png"],
  // Oil Run
  '59c128b986f77415037680df': ["?", "BPTanker.png", "BPTanker2.png", "BPTanker3.png", "BPTanker4.png"],
  // Reconnaissance
  '63ac1b741b5c95746621ddb4': ["?", "Stairs1.png", "Stairs2.png", "Stairs3.png"],
  // Bad Rep Evidence
  '5968943f86f7740d137ebfc2': ["Customs-Portable-cabin-portable.png", "Docs 0031 location.png"],
  // Special Comms
  '66ab9c5c60199cdb0902f8cc': ["MarathonSpecialCommsWoods.png"],
  '66ab9c7ea3a7219e87d4b75e': ["MarathonSpecialCommsReserve.png"],
  // Documents
  '60916aeac49cf53e4772cc3c': ["Military Document 1.png"],
  '60ae0dfe2d6a8320983d19ba': ["Military Document 2-1.png", "Military Document 2-2.png"],
  '60ae0e2c79e83a2cf96f35ce': ["Military Document 3-1.png", "Military Document 3-2.png"],
  // Capturing Outposts
  '60ec18b73b5f7d790a7ad034@Customs': ["Customs Capturing Outpost Location.png"],
  '60ec18b73b5f7d790a7ad034@Shoreline': ["Shoreline Capturing Outposts Location.png"],
  '60ec18b73b5f7d790a7ad034@Woods': ["Woods Capturing Outposts Location.png"],
  // Luxurious Life
  '6575aa67197bd678a0c3f552': ["ASAP Winery.png"],
  '65817cabba2ba6ef71fc72ca': ["?", "Luxurious Life Spawn 3.png", "Luxurious Life Spawn 1.png", "Luxurious Life Spawn 2.png", "Luxurious Life Spawn 4 5 6.png"],
  // Delivery From the Past
  '5968929e86f7740d121082d3': ["Docs 0022-Delivery From the Past.png"],
  '59674fe586f7744f4e358aa2': ["Delivery from the past dropoff.png"],
  // Gifts from Tarkov
  '61958d54aa0f643f9a0aed73': ["CargoX4Cargo.png"],
  // Overpopulation
  '617bf4e152e86c73d372a95d': ["OverpopulationMap.png"],
  // Supply Plans
  '596a0e7086f7741ddf17dbef': ["Cabins in the lumber yard.png", "Docs 0052 Location.png"],
  // Abandoned Cargo
  '675c0444db2b69f48942f37c': ["?", "Abandoned Cargo 1.png", "Abandoned Cargo 7.png", "Abandoned Cargo 3.png", "Abandoned Cargo 6.png", "Abandoned Cargo 5.png", "Abandoned Cargo 2.png", "Abandoned Cargo 4.png"],
  '6a574fe188bf38e4f6c954f6': ["Abandoned Cargo 2.png"],
  '6a574ff13e5804d879146872': ["Abandoned Cargo 1.png"],
  '6a574ff78f1b3fc8bdbb8755': ["Abandoned Cargo 3.png"],
  '6a574ffc261a237f28375818': ["Abandoned Cargo 4.png"],
  '6a575000eddb07c675a2567c': ["Abandoned Cargo 5.png"],
  '6a575004d14917ff71ab6aec': ["Abandoned Cargo 6.png"],
  '6a57500b923ac62ea96d47aa': ["Abandoned Cargo 7.png"],
  // Sanitary Standards
  '6a576ccec23300f0309ab511': ["SanitaryStandardsStashingLocation.png"],
  '6a56800fc1311a6bb4cecf9b': ["SanitaryStandardsStashingLocation.png"],
  // Shipment Tracking
  '675c04b3fc6b273a36ed294a': ["?", "ShipmentTrackingSpawn1.png", "ShipmentTrackingSpawn2.png", "ShipmentTrackingSpawn3.png", "ShipmentTrackingSpawn4.png"],
  // Urban Medicine
  '63a7d64710b7a13eb015961f': ["UrbanMedicineGarage.png"],
  '639135e0fa894f0a866afde7': ["UrbanMedicineGarage.png"],
  // Paramedic
  '64f3176921045e77405d63ba': ["?", "Ambulances Again 7.png", "Ambulances Again 4.png", "Ambulances Again 1.png", "Ambulances Again 3.png", "Ambulances Again 2.png", "Ambulances Again 5.png", "Ambulances Again 8.png", "Ambulances Again 6.png"],
  // Pharmacist
  '5969fa4886f7741ddb481544': ["Carbon Case Location.png"],
  // Operation Aquarius
  '5a3fb73b86f77458e0324376': ["Rom 206 door.png", "Inside-Room-206.png"],
  // Health Care Privacy - Part 1
  '5a6873bc86f7741f8d4589a3': ["Ambulance2.png"],
  '5a6873d786f7743ad1151d6e': ["Ambulance1.png"],
  '5a6873ec86f7743cc55d8622': ["Ambulance3.png"],
  '6a6072ab2b1e6883ea9d9311': ["Ambulance4.png"],
  // Tarkov-Style Diplomacy
  '5edabb0b0c502106f869bc03': ["PierOfficeBuilding.png", "Surgery kit.png"],
  '5edabbff0880da21347b382b': ["ShorelineLockedVillaBackEntrance.png", "Ophtalmoscope.png"],
  // Seaside Vacation
  '617bf2a6f8e6c97ec70878b7': ["SeasideVacationHouse.png", "SeasideVacationClose.png"],
  // Drug Trafficking
  '63ac210b1287ef0b827d0cb8': ["ContainerGroup.png", "InsideLab.png"],
  '626c3010a371ee3a7a3514cb': ["InsideLab.png"],
  // Disease History
  '6091698a30bb620b3239874c': ["Disease history Journal 1.png"],
  '60ae12ffb809a474875907aa': ["Disease history Journal 2.png"],
  // Hot Wheels
  '673f507029a1128d5c4d7498': ["HotWheelsLocation.png"],
  // TerraGroup Employee
  '5eff5674befb6436ce3bbaf7': ["Marked with tape flash drive-position.png"],
  '5eec9d054110547f1f545c99': ["SanitarsRoom.png"],
  // Shipping Delay - Part 2
  '673f2d9a73ff76dd6d5a6344': ["A Helping Hand Building.png"],
  '673f2d938504a2d993bc2e68': ["Warehouse Depot Woods.png"],
  '673f2da118e615f9f5550544': ["Garages Depot Woods.png"],
  // A Helping Hand
  '6752f86d538945df8cc3fc3a': ["?", "A Helping Hand Spawn 1.png", "A Helping Hand Spawn 2.png"],
  // Hidden Layer
  '67dbdd4d6a2e4b8e002b647d': ["The Labyrinth Transit Door.png"],
  // Shady Contractor
  '67a0a91f4681b4e43d13892b': ["Shady Contractor Car.png"],
  '67a0ab610345d81cb3cbb24c': ["?", "Shady Contractor Spawn 1.png", "Shady Contractor Spawn 2.png", "Shady Contractor Spawn 3.png"],
  // Needle in a Haystack
  '67a0bc81fcbc1c559d09b58f': ["Needle in a Haystack Ground Zero Courtyard.png"],
  '67a0bc83182c4b0c71edd0ce': ["Needle in a Haystack Interchange Track.png"],
  '67a0bc84f19d5b1120a55762': ["Needle in a Haystack Interchange Playground.png"],
  '67a0bc87c60a93d7a3f28b23': ["Needle in a Haystack Streets of Tarkov Playground.png"],
  '67a0bc8848d9d2cbd274ffd9': ["Needle in a Haystack Shoreline Construction.png"],
  '67a0bc8ab12fe4b1baa60e4c': ["Needle in a Haystack Shoreline Playground.png"],
  // Chemical - Part 1
  '5979fc2686f77426d702a0f2': ["?", "Chem1West2.png", "Chem1West.png", "Chem1East3.png", "Chem1East1.png", "Chem1East2.png", "Docs 0013-Location.png"],
  '5a3fbbfd86f77459d52a16a8': ["Chemical1Traincar.png"],
  // Possessor
  '669fb4a56e66d3d79183a5c9': ["Possessor Location 3.png", "Possessor Location 1.png", "Possessor Location 2.png"],
  // Metal Birds
  '66d078aadf338e6c13578080': ["LandLease MotorCont1.png", "Controller-Woods.png"],
  '5b47958e86f774598100d5e2': ["Lend Lease Woods Gyroscope pickup.png", "LandLease Gyroscope.png"],
  // Long Road
  '6193dabd5f6468204470571f@Lighthouse': ["LongRoadMap.png"],
  '6193dabd5f6468204470571f@Shoreline': ["LongRoadShorelineMap.png"],
  // Scrap Metal
  '5a37e8ae86f77415076b401d': ["Secondtankshoreline.png"],
  '5a27fc8186f7746371546243': ["Firsttankshoreline.png"],
  '5a27fc9686f774675744bb60': ["Thirdtankshoreline.png"],
  // Killer Argument
  '6746061983996c4aa4765025': ["?", "Killer Argument Spawn 1.png", "Killer Argument Spawn 2.png", "Killer Argument Spawn 3.png", "Killer Argument Spawn 4.png", "Killer Argument Spawn 5.png"],
  // Closer to the People
  '675c04f4db8807b75d0f38eb': ["?", "Closer to the People Spawn 1.png", "Closer to the People Spawn 2.png", "Closer to the People Spawn 3.png", "Closer to the People Spawn 4.png"],
  // Route Deviation
  '67460118d3498f1b35e0a025': ["Route Deviation Collapsed Crane.png"],
  '6746011dfd1dc9d0f502e55d': ["Route Deviation Old Scav Checkpoint.png"],
  '674601247aa943781a1cf3fc': ["Route Deviation Pinewood Hotel.png"],
  '674601282043d1ef3c6b2eec': ["Route Deviation City Center.png"],
  '6746012a35218bb89951248e': ["Route Deviation Tram.png"],
  '6746012d871e69a9abb5873d': ["Route Deviation Rodina Cinema.png"],
  // New Paths
  '66aa5b2cecad9c067780924b': ["MarathonNewDayNewPathsGZ.png"],
  '66aa5bb281dff8466b076894': ["Ground Zero to Street of Tarkov.png"],
  // Hindsight 20/20
  '674da90a45aa075a44b4d687': ["Hindsight 1st.png"],
  '674da90f96d4f32d517cb770': ["Hindsight 2nd.png"],
  '674602682cb1c1f5999f27aa': ["Hindsight Bunker Entrance.png"],
  '674da9141cc05673dc69e7e7': ["Hindsight 3rd.png"],
  // Forge a Friendship
  '6740a202086cf3dbf687279a': ["?", "Forge a Friendship Spawn 1.png", "Forge a Friendship Spawn 2.png", "Forge a Friendship Spawn 3.png", "Forge a Friendship Spawn 4.png", "Forge a Friendship Spawn 5.png"],
  // Corporate Perks
  '65733403eefc2c312a759ddc': ["Developer's Secrets - Part 1 Building.png"],
  '65801ad655315fdce2096bec': ["Developer's Secrets - Part 1 Room.png"],
  // Pets Won't Need It - Part 2
  '6573387d0b26ed4fde798de4': ["Pets Won't Need It Part 2 Pharmacy 3.png"],
  '657338ded9b444e1fb07b1a8': ["Pets Won't Need It Part 2 Pharmacy 2.png"],
  '657338ed8e8e3a05445b760d': ["Pets Won't Need It Part 2 Pharmacy 1.png"],
  // Pets Won't Need It
  '64f731fa39e45b527a7c4300': ["VetClinic1.png", "VetClinic4.png"],
  '64f732240e186112c4455d84': ["X-ray key locked door.png"],
  '6a568465f58d7f6b0a60fe7f': ["Pets Won't Need It Part 2 Pharmacy 3.png"],
  '6a56846efc5f232676a88d09': ["Pets Won't Need It Part 2 Pharmacy 2.png"],
  '6a56847638efe4385b7efdb3': ["Pets Won't Need It Part 2 Pharmacy 1.png"],
  // Rite of Passage
  '675c1f040a1128e59422a876': ["Rite of Passage map.png"],
  '675c1f17cf59d5433be7ae77': ["Rite of Passage map.png"],
  // Pest Control
  '608a8356fa70fc097863b8f8': ["pestcontrol.png"],
  // Debtor
  '63a7cd3aee7b4d0d5507baee': ["HotelRoom206Door.png", "DeadDebtor.png"],
  '6a5a9710671cbfe928bbfde2': ["Chek15AptDoor.png"],
  // Saving Private Roman
  '69c2740bdbeade0b8e55eeea': ["WoodsTransitToLighthouse.png"],
  '69c2745137b8de0e367891c6': ["LighthouseTransitToWoods.png"],
  // Discombobulate
  '6744ae5cc771515803d615ec': ["Discombobulate Spot 1.png"],
  '6744ae63b3b4be24ffc607a4': ["Discombobulate Spot 2.png"],
  '6744ae65f8c1438fb9374575': ["Discombobulate Spot 3.png"],
  // The Price of Independence
  '6745c8ccb4adeab3910332cc': ["?", "TPoI Spawn 1.png", "TPoI Spawn 2.png", "TPoI Spawn 3.png", "TPoI Spawn 4.png", "TPoI Spawn 5.png"],
  '6745c8de22c7ee46e3319c34': ["TPoI Reserve Stashing Location.png"],
  '6745c986a3e10e0bf6472d8e': ["TPoI Flares Map.png"],
  '6745c992bf76b3aeaf6370e0': ["TPoI Flares Map.png"],
  '6745cbee909d2013670a4a60': ["?", "TPoI Spawn 1.png", "TPoI Spawn 2.png", "TPoI Spawn 3.png", "TPoI Spawn 4.png", "TPoI Spawn 5.png"],
  '6745cbee909d2013670a4a63': ["TPoI Reserve Stashing Location.png"],
  '6745cbee909d2013670a4a6a': ["TPoI Flares Map.png"],
  '6745cbee909d2013670a4a6c': ["TPoI Flares Map.png"],
  // Protect the Sky
  '6744ab1def61d56e020b5c5f': ["?", "Protect the Sky Spawn 1.png", "Protect the Sky Spawn 2.png", "Protect the Sky Spawn 3.png", "Protect the Sky Spawn 4.png", "Protect the Sky Spawn 5.png"],
  // Return the Favor
  '639915f339cb4711771bedc6': ["RTTBlackSVU.png", "RTTBlackSVU2.png"],
  '63991601deadb12b2d7c6027': ["RTTCrates.png"],
  // Following the Bread Crumbs
  '63a7cf9f04d3dc28a52a20fa': ["Lab Key testing area (weap.) - Outside.png"],
  '63a7cfe104d3dc28a52a20fc': ["The Lab Showcase 16.png"],
  '639ae49a5e3c9b787264d675': ["?", "BreadCrumbsReception.png", "BreadCrumbsReception2.png", "BreadCrumbsRightSideTable.png", "BreadCrumbsUnlocked1.png", "BreadCrumbsFloor.png", "BreadCrumbsChair1.png", "BreadCrumbsChair2.png", "BreadCrumbsOneScreenDesk.png", "BreadCrumbsDesk.png"],
  // Missing Informant
  '63a7cee004d3dc28a52a20f8': ["BackupHideoutDoor.png"],
  '63990a1ddcdd126fef1771c1': ["?", "MIJournal2.png", "MIJournal3.png", "MIJournal1.png"],
  // Natural Exchange
  '6740a0c33c7152ccfe151146': ["NaturalExchangePlacement1.png"],
  '6740a0d5b05fb787316fe7d5': ["NaturalExchangePlacement2.png"],
  // Provocation
  '639a77b97cb1a8023d49f683': ["KibaFencedCrate.png", "ProvocationKibaPlacement.png"],
  '639a78046402c537c15d012f': ["IC-Saferoom EXFIL.png", "ProvocationCouch.png"],
  '639a78c27cb1a8023d49f684': ["21ws outside.jpg", "ToiletPaperPlacement.png"],
  // Snatch
  '6399b45d98e4ed53fa4632db': ["?", "SnatchForgedIntel.png", "SnatchContainerBlueInside.png"],
  '6399c929d65735732c6ba766': ["SnatchOriginalIntel.png"],
  '6399ca5fe101160ce05706ac': ["SnatchBMP2.png", "SnatchOriginalIntel.png"],
  // Small Business - Part 3
  '666733e0c62a5c652f3c4b45': ["SmallBusinessPart3Church.png", "ShorelineChurchInside.png"],
  '666733e3f2c2969cf600991b': ["Shorelineritualsite.png"],
  '666733e565831d5bafa18bbb': ["The second ritual spot in the Woods.png"],
  '666733e7430c8972d6a5f438': ["CheckPointViewToMarkedCircle.png", "Cultists ritual place.png"],
  // Spotter
  '63a7d2acee7b4d0d5507baf2': ["ConcordiaSnipingSpot.png"],
  '639c359f0a20a7001f00c7a8': ["SpotterTable.png"],
  '63a7d315f32fa1316250c3d2': ["Apt10Bedroom.png"],
  '639c39807c1532d85b0162a9': ["SpotterPrimorsky.png"],
  // Trouble in the Big City
  '63bd64552803ffbfad0e3e48': ["TroubleBigCity MarkSpot.png"],
  '639aea2228d8a21b593a3491': ["TroubleBigCity MarkSpot.png", "TroubleBigCity MarkSpot2.png"],
  '63bd64ba3d34b0e64b0d0a17': ["TroubleMap.png"],
  // Payback
  '63a9ad4cc31b00242d28a99d': ["PaybackFlareMap.png"],
  // Order From Outside
  '673f61d9c2bc3dc676297fde': ["?", "Order From Outside Spawn 1.png", "Order From Outside Spawn 2.png", "Order From Outside Spawn 3.png"],
  '673f61ea87e01cfaf780a482': ["Order From Outside Stashing Location.png"],
  // The Tarkov Butcher
  '67a0d92a6cf4a5745d0bc94f': ["?", "The Tarkov Butcher Ground Zero Spawn 1.png", "The Tarkov Butcher Ground Zero Spawn 2.png", "The Tarkov Butcher Ground Zero Spawn 3.png"],
  '6a57565d0c4e021f681b32f0': ["The Tarkov Butcher Streets of Tarkov Location.png"],
  // Hot Wheels - Let's Try Again
  '673f5a9537550b9d7fd30777': ["HotWheelsLocation.png"],
  // Another Shipping Delay
  '6740b64f024f0e44fbed2c48': ["Another Shipping Delay Car.png"],
  // Green Corridor
  '63a7d53904d3dc28a52a2100': ["StreetsConvoy.png"],
  '63a7d58004d3dc28a52a2102': ["StreetsConvoyAmbushSpot.png"],
  // Invasive Therapy
  '6a7ae5f20bc48d094a928d3d': ["Invasive Therapy Med bay Stash.png"],
  '6a7ae5f45e291533cfe8bafa': ["Invasive Therapy Guest hall Stash.png"],
  '6a7ae5f66e0065c75adca672': ["Invasive Therapy Ammo stockpile Stash.png"],
  // Stimulating Demand
  '6a7af0a1ab2c638179e73c4c': ["Stimulating Demand Spawn.png"],
  // Sisyphus
  '6a7b0e6d485bcb39de7288de': ["Sisyphus Case 1 Stashing.png"],
  '6a7b0ea2a83358328235f137': ["Sisyphus Case 2 Stashing.png"],
  '6a7b0e38c6bb6d4b1474bf8a': ["Sisyphus Case 1 Spawn.png"],
  '6a7b0e8a60e1bf7f0ccd78cf': ["Sisyphus Case 2 Spawn.png"],
  // Make Amends
  '6391d9c5f8e5dd32bf4e3ab4': ["?", "To the Light Getting Acquainted Spawn 3.png", "To the Light Getting Acquainted Spawn 4.png", "To the Light Getting Acquainted Spawn 2.png", "To the Light Getting Acquainted Spawn 1.png"],
  '6391d9ba4b15ca31f76bc325': ["?", "To the Light Getting Acquainted Spawn 3.png", "To the Light Getting Acquainted Spawn 4.png", "To the Light Getting Acquainted Spawn 2.png", "To the Light Getting Acquainted Spawn 1.png"],
  // Make Amends - Security
  '63ca9ffa9ca47f0e03035bab': ["MakeAmendsBus.png"],
  '63caa01f36708dc7f80c138b': ["MakeAmendsBulldozer.png"],
  '63caa0367b2aee263d0f018c': ["MakeAmendsPoliceTruck.png"],
  '63caa0439ca47f0e03035bac': ["MakeAmendsArmyTruck.png"],
  // Ask for Directions
  '674492e56e8d2d5239a3fd37': ["Ask for Directions Plant 1.png"],
  '674492ebf6f84f7d09ef1abb': ["Ask for Directions Plant 2.png"],
  '674492f0636d0661476732f2': ["Ask for Directions Plant 3.png"],
  '674492f30f45cb752f21df39': ["Ask for Directions Plant 4.png"],
  // Wiring the Vessel
  '69e559bf4b53b554a2779130': ["?", "Wiring the Vessel Leading to engine Equipment.png", "Wiring the Vessel Near the storage Equipment.png", "Wiring the Vessel Under engine Equipment.png", "Wiring the Vessel Control Room.png"],
  // Peaceful Atom
  '69ce1f84ebbdbf36a200627e': ["?", "Peaceful Atom Control Room Spawn.png", "Peaceful Atom Overseeing Cabin Spawn.png", "Peaceful Atom Automation Room Spawn.png"],
  // No One Walks Away from This Business
  '6afff81825e7cd0e1237ed80': ["No One Walks Away from This Business Customs Location.png"],
  '6afff81825e7cd0e1237ed82': ["No One Walks Away from This Business Shoreline Location.png"],
  '6afff81825e7cd0e1237ed89': ["ShorelineLockedVillaBackEntrance.png"],
  // Make Amends - Quarantine
  '62692a8a161ea75b3470d90e': ["The Lab Showcase 16.png"],
  // Chemical - Part 2
  '597a0be986f774273b74f673': ["?", "Sliderkey Location.png", "Sealed Letter Location.png"],
  '597a0bb486f77426d66c0634': ["?", "Sliderkey Location.png", "Sealed Letter Location.png"],
};
