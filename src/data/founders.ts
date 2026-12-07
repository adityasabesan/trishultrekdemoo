import shishpal from "@/assets/Shishpal_Rana.jpeg";
import sildar from "@/assets/Singh_Rawat.jpeg";
import vivesh from "@/assets/Vivesh_Rawat.jpg";
import videshPortrait from "@/assets/Videsh_Pawar.jpeg.asset.json";

export const FEATURED_FOUNDER = {
  img: shishpal,
  name: "Shishpal Rana",
  role: "Founder",
};

export const TEAM_FOUNDERS = [
  {
    img: sildar,
    name: "Sildar Singh Rawat",
    role: "Founder",
    text: "Founder of Trishul Treks, part of the Sankri team that plans and runs our treks.",
  },
  {
    img: vivesh,
    name: "Vivesh Rawat",
    role: "Co-founder",
    text: "Co-founder of Trishul Treks, part of the Sankri team that plans and runs our treks.",
  },
  {
    img: videshPortrait.url,
    name: "Videsh Pawar",
    role: "Founder",
    text: "Founder of Trishul Treks; part of the Sankri team dedicated to client safety, briefings, and eco-friendly mountain hospitality.",
  },
];

export const ALL_FOUNDERS = [FEATURED_FOUNDER, ...TEAM_FOUNDERS];