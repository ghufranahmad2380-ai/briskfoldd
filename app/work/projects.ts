import { projects } from "@/components/projects";

type Project = (typeof projects)[number];
type Study = {
  title: string;
  summary: string;
  chapters: [string, string][];
};

const studies: Record<Project["image"], Study> = {
  "tasty-broasted": {
    title: "Tasty Broasted — Restaurant website design",
    summary: "A customer who knows their order can call straight away. Someone still choosing can browse dishes first. The website makes room for both.",
    chapters: [
      ["Two ways to start", "The first screen pairs a menu link with phone and online ordering. A regular can skip the menu. A new visitor can explore the food before choosing how to order."],
      ["A shorter route through the menu", "Broasted chicken, seafood, sandwiches and juices each have their own category. On a phone, that gives a customer looking for one dish a way past the rest of the menu."],
      ["Where the order goes", "The phone link opens the dialler and the online option takes customers to HungerStation. The restaurant keeps its existing ordering channels. Visitors planning to eat in can check the hours and open directions."],
    ],
  },
  lylia: {
    title: "LYLIA Café — Coffee shop website concept",
    summary: "A café can be a quick stop for coffee or a place to spend the evening. This concept gives visitors a way to plan either visit.",
    chapters: [
      ["A small selection first", "Six featured drinks and desserts introduce the café. Close-ups of the cheesecake and coffee show the textures, while the short descriptions explain what is in each item."],
      ["Prices within reach", "A direct link to the full menu sits next to the selection. A visitor checking the price of a latte can go straight there without browsing all six photographs."],
      ["Beyond the counter", "Billiards gets a separate place in the navigation. Friends planning an evening can look up the rates and directions without hunting through the food menu."],
    ],
  },
  "matam-lahori": {
    title: "Lahori Desi Restaurant — Menu design concept",
    summary: "A mobile menu for people who know their favourite dish by name and people discovering Lahori cooking for the first time.",
    chapters: [
      ["A menu with two audiences", "Someone looking for paya can recognise the name immediately. For someone who has never tried it, a photograph offers another way into the menu."],
      ["Let the food stand out", "The deep green background keeps the warm colours of the food in focus. Large serif headings separate the restaurant story from the dishes and keep the page easy to scan."],
      ["From breakfast to breads", "The menu groups familiar dishes such as anda chana with breakfast choices and separates tawa specialties, curries and naan. A customer can narrow the choice before reading individual entries."],
    ],
  },
};

function website(project: Project) {
  return {
    ...studies[project.image],
    slug: project.image,
    name: project.name,
    classification: project.classification,
    images: [`/work/${project.image}-desktop.webp`, `/work/${project.image}-mobile.webp`],
    website: project,
  };
}

const tracker: Study = {
  title: "Enquiry Tracker — Interactive workflow demo",
  summary: "Try a small business enquiry tracker. Filter five sample enquiries, change a status and see which conversations still need a reply.",
  chapters: [
    ["Who needs a reply?", "A studio can receive a new website request while it is waiting for details on a different job. A single inbox mixes the two. The tracker separates new messages, follow-ups and finished conversations."],
    ["Try one handover", "Open New and change one enquiry to Follow-up. It leaves the new list, the totals change, and the next action becomes sending a reply. Mark it completed when the conversation is finished."],
    ["A safe sample", "All five records are fictional. Changes stay in this browser tab until you reset the demo or leave the page. No message is sent and no customer account is required."],
  ],
};

const studio: Study = {
  title: "Designing Briskfold — A responsive studio website",
  summary: "How an engraved eye, an orange sailboat and two different image crops shaped the Briskfold website across desktop, tablet and phone.",
  chapters: [
    ["Start with the illustration", "The image already had a palette. The dark marks in the eye led to navy type, the paper became the background, and the small orange sail gave us the accent for rules and details."],
    ["Keep the sail in frame", "On a wide screen the text sits in the blank paper beside the eye. On a phone the square crop sits below the buttons. On tablets the copy takes only the space it needs, leaving room for the boat on the first screen."],
    ["Let people try the work", "A screenshot can show the layout of a business tool. It cannot show what happens when a request changes hands. The Enquiry Tracker uses five fictional enquiries so visitors can change a status and watch the queue update."],
  ],
};

export const workPages = [
  website(projects[0]),
  {
    ...tracker, name: "Enquiry Tracker", slug: "enquiry-tracker",
    classification: "Interactive concept · Sample data", images: [], website: null,
  },
  website(projects[1]),
  website(projects[2]),
  {
    ...studio, name: "Designing Briskfold", slug: "briskfold",
    classification: "Studio project · Design and development",
    images: ["/hero-background.png", "/hero-mobile.png"], website: null,
  },
];
