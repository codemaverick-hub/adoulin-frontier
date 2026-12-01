// Albums for studio.html. Pick one from the "Album" menu on the page.
// Local files (optional): tracks/<album>/<NN Title>.mp3. Each song plays its MP3 when the file is there, else streams from Suno.
// Order = the order the songs were made (track 1 first). Side A = take 1, Side B = take 2.
window.ALBUMS = {
  "Adoulin Frontier Lofi (Side A)": [
    "01 Harbor Lights of the Sacred City.mp3",
    "02 Maps by Candlelight.mp3",
    "03 Pioneer's Breakfast.mp3",
    "04 Rain on the Palm Terraces.mp3",
    "05 Airship Over the Big Bridge.mp3",
    "06 Swordmaiden's Day Off.mp3",
    "07 Waterfalls Between the Tiers.mp3",
    "08 Expedition Journal.mp3",
    "09 Night Market on the Docks.mp3",
    "10 Beyond the Great Wall.mp3",
  ],
  "Adoulin Frontier Lofi (Side B)": [
    "01 Harbor Lights of the Sacred City.mp3",
    "02 Maps by Candlelight.mp3",
    "03 Pioneer's Breakfast.mp3",
    "04 Rain on the Palm Terraces.mp3",
    "05 Airship Over the Big Bridge.mp3",
    "06 Swordmaiden's Day Off.mp3",
    "07 Waterfalls Between the Tiers.mp3",
    "08 Expedition Journal.mp3",
    "09 Night Market on the Docks.mp3",
    "10 Beyond the Great Wall.mp3",
  ],
  "Ulbuka Wildlands Score (Side A)": [
    "01 First Steps into the Jungle.mp3",
    "02 Colossal Trees at Dawn.mp3",
    "03 River Crossing.mp3",
    "04 Basalt Fields Under Stars.mp3",
    "05 Pioneers' Camp.mp3",
    "06 Rainforest Downpour.mp3",
    "07 Ruins in the Canopy.mp3",
    "08 Skyward Survey.mp3",
    "09 The Twin Giants Sleep.mp3",
    "10 Homeward Under Sail.mp3",
  ],
  "Ulbuka Wildlands Score (Side B)": [
    "01 First Steps into the Jungle.mp3",
    "02 Colossal Trees at Dawn.mp3",
    "03 River Crossing.mp3",
    "04 Basalt Fields Under Stars.mp3",
    "05 Pioneers' Camp.mp3",
    "06 Rainforest Downpour.mp3",
    "07 Ruins in the Canopy.mp3",
    "08 Skyward Survey.mp3",
    "09 The Twin Giants Sleep.mp3",
    "10 Homeward Under Sail.mp3",
  ],
};

window.TRACKS = [];

// Suno song ids, same order as ALBUMS (track 01 first). With no local MP3s, studio.html streams these
// through Suno's embedded player (works for signed-out visitors too). sec = length, used to auto-advance.
window.SUNO = {
  "Adoulin Frontier Lofi (Side A)": [
    { title: "Harbor Lights of the Sacred City", id: "77d36519-8dd0-4eff-965e-8fa7fa63b61c", sec: 130 },
    { title: "Maps by Candlelight", id: "ca308e1d-77e8-4e26-98e5-a000be5014e2", sec: 183 },
    { title: "Pioneer's Breakfast", id: "0484e82f-10f2-4517-b87f-d25d7c0a0c52", sec: 168 },
    { title: "Rain on the Palm Terraces", id: "d59cfe31-540d-4da8-ae6a-0ce7e8f11b0d", sec: 193 },
    { title: "Airship Over the Big Bridge", id: "f2be3f08-9071-4b14-8ebc-76794be591f4", sec: 179 },
    { title: "Swordmaiden's Day Off", id: "6fdb4401-263a-46c3-87c0-46de57e9096c", sec: 178 },
    { title: "Waterfalls Between the Tiers", id: "507d0282-44ad-418f-ace3-89149cede27e", sec: 178 },
    { title: "Expedition Journal", id: "2de02764-bfba-4866-893e-5ed68cd9ab50", sec: 163 },
    { title: "Night Market on the Docks", id: "dd2d12ac-83f2-474d-b090-e8d2a01a426e", sec: 187 },
    { title: "Beyond the Great Wall", id: "2216698f-2695-4f89-983a-5769f27d6ba1", sec: 193 },
  ],
  "Adoulin Frontier Lofi (Side B)": [
    { title: "Harbor Lights of the Sacred City", id: "df4eb4ea-7223-4d62-8e66-d19ffe87aba1", sec: 180 },
    { title: "Maps by Candlelight", id: "a2c8d4e5-2d4a-40be-8a0f-2ce45230f0e0", sec: 187 },
    { title: "Pioneer's Breakfast", id: "9570e8fb-0b4d-4353-988c-7eaaefec952a", sec: 164 },
    { title: "Rain on the Palm Terraces", id: "44d59e88-5432-42ed-b6a0-7370ae83a7eb", sec: 192 },
    { title: "Airship Over the Big Bridge", id: "5383dbe4-6b0a-4b46-a768-70a8ebb7a5a3", sec: 183 },
    { title: "Swordmaiden's Day Off", id: "35a28c3b-2524-4a34-ab4d-479c5d160d45", sec: 168 },
    { title: "Waterfalls Between the Tiers", id: "aa8644b4-4ca2-49ce-b464-048b23ec9573", sec: 187 },
    { title: "Expedition Journal", id: "7b54e613-6f87-45e4-a9d6-b69917e6479a", sec: 174 },
    { title: "Night Market on the Docks", id: "f9f2cb89-b6be-4a41-b628-ab8227403d28", sec: 183 },
    { title: "Beyond the Great Wall", id: "979f474b-9117-4220-97d6-f5b07cb3a8a6", sec: 217 },
  ],
  "Ulbuka Wildlands Score (Side A)": [
    { title: "First Steps into the Jungle", id: "0d18e45f-4517-4807-9f02-beb89a26ecd3", sec: 145 },
    { title: "Colossal Trees at Dawn", id: "51fb06fa-7846-43d1-accf-9a6cd10f7ea9", sec: 218 },
    { title: "River Crossing", id: "365e5d2d-715c-4977-a1c9-d179cdf6414f", sec: 113 },
    { title: "Basalt Fields Under Stars", id: "2b303cee-a758-4696-9de7-06ba647c3ab6", sec: 223 },
    { title: "Pioneers' Camp", id: "3e97b809-4b74-438f-bbb4-be5b16cde54f", sec: 143 },
    { title: "Rainforest Downpour", id: "578630a0-6a19-4600-b1e2-830671b28f25", sec: 255 },
    { title: "Ruins in the Canopy", id: "dddf1377-3d95-4533-86f5-43f0d06ee4e0", sec: 148 },
    { title: "Skyward Survey", id: "72b142d1-70c1-483f-aa06-a8ef65f80e67", sec: 178 },
    { title: "The Twin Giants Sleep", id: "38e4cb7b-bf1e-4cbe-97a1-457ecaacdc57", sec: 184 },
    { title: "Homeward Under Sail", id: "11d06f36-bb65-4271-a0cf-9ea10b964465", sec: 164 },
  ],
  "Ulbuka Wildlands Score (Side B)": [
    { title: "First Steps into the Jungle", id: "78ffa9de-7be4-4d99-afe6-40f4abc3585d", sec: 144 },
    { title: "Colossal Trees at Dawn", id: "ec2c134b-54a9-4660-90d7-761db785304e", sec: 222 },
    { title: "River Crossing", id: "03862830-0bf5-4231-bcf9-ee21164c8863", sec: 138 },
    { title: "Basalt Fields Under Stars", id: "a9a02bda-1ad7-40e9-9923-7a439ddc0f51", sec: 209 },
    { title: "Pioneers' Camp", id: "db64486d-37ae-4c55-99eb-f04b83a8d8f6", sec: 131 },
    { title: "Rainforest Downpour", id: "754f4027-c47e-4fd6-b238-d21a9853474e", sec: 209 },
    { title: "Ruins in the Canopy", id: "1d4c5ec6-8b9a-4766-bd5c-b5287e1fc2a2", sec: 173 },
    { title: "Skyward Survey", id: "e81d2320-a37d-44f3-af4b-73ba5eb0b4c4", sec: 172 },
    { title: "The Twin Giants Sleep", id: "75b9d003-5c69-403f-9f8a-c5d5d63d729d", sec: 182 },
    { title: "Homeward Under Sail", id: "424ba9e2-1fa5-47a6-8efc-8b866743d0ef", sec: 159 },
  ],
};

// Private Suno playlists, one per album ("Album on Suno" link in the Music panel). Private; Suno lists them newest-first.
window.SUNO_PLAYLISTS = {
  "Adoulin Frontier Lofi (Side A)": "a0ba9c11-4c46-4300-8caa-25f787e84cf1",
  "Adoulin Frontier Lofi (Side B)": "871af596-018e-4c6f-9eec-4fa8386503e9",
  "Ulbuka Wildlands Score (Side A)": "e650aaf8-7ed7-46b0-b497-7f0b22245eb2",
  "Ulbuka Wildlands Score (Side B)": "3e5cd2fa-8d0b-4afb-a831-503f7bf95359",
};
