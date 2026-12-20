import Footer from "../components/Footer.jsx";
import NavigationBar from "../components/NavigationBar.jsx";

const CONTACT_URL = "https://github.com/rifqialamsyh/fake-fun/issues";

const SECTIONS = [
  {
    title: "Agreeing to these terms",
    body: [
      "By using FakeFun, or by saving or sharing an image made with it, you agree to these terms. If you don't agree, don't use it.",
      "You must be old enough to enter into a contract where you live. If you aren't, a parent or guardian must agree for you.",
    ],
  },
  {
    title: "What FakeFun is",
    body: [
      "FakeFun is a free joke generator. It makes pictures of runs that never happened. Every route, distance, pace and time is invented, by you or at random.",
      "The images are not records of exercise. FakeFun does not make activity files and does not connect to or upload to any fitness platform.",
    ],
  },
  {
    title: "You are responsible for what you make",
    body: "You decide what goes into an image and what happens to it. Wherever you are and whenever you use FakeFun, you are responsible for:",
    list: [
      "everything you type, draw or add, including photos;",
      "every image you save, post, send or give to someone else, and what you say about it;",
      "following the laws that apply to you and the rules of any platform where you post;",
      "what follows from your use, such as complaints, removed posts, or suspended accounts.",
    ],
  },
  {
    title: "What you must not do",
    body: "Don't use FakeFun or its images to:",
    list: [
      "deceive anyone for money, prizes, work, insurance, sponsorship, bets or any other benefit;",
      "enter or qualify for a race, challenge, leaderboard, or health or reward programme;",
      "serve as evidence or an alibi, or support a false statement to an employer, school, insurer, court or authority;",
      "pretend to be someone else, or harass, defame or harm anyone;",
      "suggest that Strava or any other company made, approved or verified an image;",
      "break any law, or infringe anyone's copyright, trademark, privacy or other rights;",
      "attack, overload or misuse the site or the map services it relies on.",
    ],
  },
  {
    title: "Your photos and images",
    body: [
      "Your photos stay yours. Only add photos you have the right to use, and get permission from people who can be recognised in them.",
      "We never receive your photos or finished images, so we can't check, recall or delete them.",
    ],
  },
  {
    title: "Other companies and their trademarks",
    body: [
      "FakeFun is an independent project. It is not made, sponsored, endorsed or approved by, or affiliated with, Strava, Garmin, Nike or any other company.",
      "All trademarks, names and logos belong to their owners. These terms give you no right or licence to use them. If you use one in an image, getting any permission you need is up to you.",
    ],
  },
  {
    title: "Reporting a problem",
    body: "If you think something on this site infringes your rights, tell us what it is and who you are, and we will look into it and remove it where appropriate. Reports are public, so leave out private details.",
    link: ["Contact us on GitHub", CONTACT_URL],
  },
  {
    title: "Privacy and outside services",
    body: "FakeFun has no accounts, adverts or analytics. Your photo, run details and finished image stay in your browser. Some information does go to others:",
    list: [
      "OpenStreetMap receives your IP address and the map area you view in the editor.",
      "If you turn on “Follow streets”, the points you tap and your IP address go to routing.openstreetmap.de, run by FOSSGIS e.V.",
      "If you choose “Go to my location”, your browser asks you first. We don't receive your location, but the map then loads that area from OpenStreetMap.",
      "The company hosting this site may keep ordinary server logs, such as IP addresses.",
    ],
    after: "Those services have their own terms and privacy policies, and we don't control them.",
  },
  {
    title: "Not health or safety advice",
    body: "Distances, paces and routes are made up. Don't use them for training or navigation. A route may cross private land, busy roads or places that aren't safe.",
  },
  {
    title: "No warranty",
    body: "FakeFun is provided free, as it is and as available. As far as the law allows, we make no promises that it will work without errors or interruption, that it will suit a particular purpose, or that any platform will accept an image.",
  },
  {
    title: "Limits on our liability",
    body: [
      "As far as the law allows, FakeFun and the people who run it are not liable for loss or damage that comes from your use of the site, from images you make or share, from what other people do with them, or from outside services.",
      "Nothing in these terms removes responsibility that the law doesn't let us exclude, or takes away rights you have as a consumer.",
    ],
  },
  {
    title: "Claims caused by your use",
    body: "If someone makes a claim against FakeFun or the people who run it because you broke these terms, broke the law or infringed someone's rights, you agree to cover the resulting losses and reasonable legal costs, as far as the law allows.",
  },
  {
    title: "Using FakeFun in different countries",
    body: "FakeFun can be opened from anywhere, but we don't claim it is lawful or suitable everywhere. If using it is against the law where you are, don't use it.",
  },
  {
    title: "Changes to the site or these terms",
    body: "We may change or close the site, or block misuse. If we change these terms, we will update the date at the top. New terms apply only to use after that date. Please check them when you come back.",
  },
  {
    title: "Law and disputes",
    body: [
      "The laws of the Republic of Indonesia apply to these terms. If there is a problem, contact us first and give us 30 days to settle it with you. After that, either side may take it to the competent courts in Indonesia.",
      "If the law where you live gives you protections or a choice of court that can't be waived, you keep them.",
      "If part of these terms turns out to be invalid, the rest still applies.",
    ],
  },
];

export default function ToSPage() {
  return (
    <>
      <title>Terms of Service | Fake Fun</title>
      <NavigationBar className="bg-infield" />
      <main className="mx-auto max-w-2xl px-5 py-14 leading-relaxed">
        <h1 className="text-4xl font-bold">Terms of Service</h1>
        <p className="mt-2 text-sm">Last updated: December 20, 2026</p>
        <p className="mt-8">
          In short: FakeFun makes joke images. Don't use them to cheat or deceive anyone for gain. What you make
          and where you post it is your responsibility. In these terms, “we” means the people who run FakeFun.
        </p>
        <ol className="mt-10 list-decimal space-y-8 pl-8 marker:text-xl marker:font-bold">
          {SECTIONS.map(({ title, body, list, after, link }) => (
            <li key={title} className="pl-2">
              <h2 className="text-xl font-bold">{title}</h2>
              {[body].flat().map((text) => (
                <p key={text} className="mt-2">
                  {text}
                </p>
              ))}
              {list && (
                <ul className="mt-3 list-disc space-y-1 pl-5">
                  {list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {after && <p className="mt-3">{after}</p>}
              {link && (
                <a
                  href={link[1]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-semibold text-track underline underline-offset-4"
                >
                  {link[0]}
                </a>
              )}
            </li>
          ))}
        </ol>
      </main>
      <Footer />
    </>
  );
}
