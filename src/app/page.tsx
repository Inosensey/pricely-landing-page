import Image from 'next/image'
import Feature from '@/components/Feature'
import PhonePair from '@/components/PhonePair'
import SinglePhone from '@/components/SinglePhone'
import { APP_URL, DESCRIPTION, FEEDBACK_URL, SITE_URL, TAGLINE } from '@/config'

const FAQ = [
  {
    question: 'Do I need an account?',
    answer: 'No. There is no sign-up and no login. Open Pricely and start adding your items.',
  },
  {
    question: 'Does it work without internet?',
    answer:
      'Yes. Open it once with internet, and after that it works offline too. That is handy if your signal is weak where you work.',
  },
  {
    question: 'Where is my data kept?',
    answer:
      'On your own phone or computer, inside the browser. Nothing is sent to a server. Clearing your browser data also clears Pricely, so use Download backup in Settings now and then. You can restore the file on any device.',
  },
  {
    question: 'What kind of business is it for?',
    answer:
      'Anything where you can list what you spend: food and baking, buying and reselling, a laundry shop, other services. You name your own expenses, so it fits your business.',
  },
  {
    question: 'Is it finished?',
    answer:
      'Pricely is in beta. It already does the main job well, and it keeps getting better as sellers try it and tell me what is confusing.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Pricely',
  description: DESCRIPTION,
  url: SITE_URL,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android, iOS',
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="sticky top-0 z-20 border-b border-line bg-page/90 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-extrabold tracking-tight">
            <Image src="/icon-192.png" alt="" width={28} height={28} className="rounded-md" />
            Pricely
          </a>
          <div className="flex items-center gap-5 text-sm">
            <a href="#how" className="hidden text-ink-muted hover:text-ink sm:inline">
              How it works
            </a>
            <a href="#install" className="hidden text-ink-muted hover:text-ink sm:inline">
              Install
            </a>
            <a href="#faq" className="hidden text-ink-muted hover:text-ink sm:inline">
              FAQ
            </a>
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary px-4! py-2! text-sm">
              Open Pricely
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:pb-24 md:pt-20">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Know your cost.
              <br />
              Set your price.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
              Pricely works out what each of your items really costs you, then helps you pick a price that leaves you a
              profit. Made for small sellers: bakers, resellers, laundry shops, anyone who sells something.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Open Pricely
              </a>
              <a href="#how" className="btn-secondary">
                See how it works
              </a>
            </div>
            <p className="mt-6 text-sm text-ink-muted">No account. Works offline. Your data stays on your phone.</p>
          </div>
          <SinglePhone
            src="/screens/pricing-1.webp"
            alt="Pricely's pricing screen showing three suggested prices for a chocolate cake: markup, profit margin and fixed profit."
            priority
          />
        </section>

        {/* HOW IT WORKS */}
        <div id="how" className="scroll-mt-16" />
        <Feature
          tinted
          title="Add up everything you spend"
          body="List what goes into your item, like supplies, packaging and your own time. Then list what keeps the business running, like rent and electricity. Pricely adds it all up into one cost per unit, live as you type."
          points={[
            'Two groups, each with its own subtotal',
            'Made a batch of 4 cakes? It divides the cost for you',
            'Counts waste too, like trimmings or spoilage',
          ]}
        >
          <PhonePair
            first={{
              src: '/screens/expenses-1.webp',
              alt: 'The Expenses step for a chocolate cake, listing flour, sugar and eggs with their costs and a cost per unit at the bottom.',
            }}
            second={{
              src: '/screens/expenses-2.webp',
              alt: 'The same screen scrolled down to Running the business, with gas, rent and internet.',
            }}
          />
        </Feature>

        <Feature
          phonesFirst
          title="Enter shared costs once"
          body="Flour, rent, internet: you use them again and again. Add them to your Shared list one time, then drop them into any item. When a price changes, update it in one place and every item follows."
          points={[
            'Monthly bills like rent are spread across the units you make',
            'See how many items use each one',
            'Delete one, and your items keep its last price',
          ]}
        >
          <PhonePair
            first={{
              src: '/screens/shared-1.webp',
              alt: 'The Shared expenses screen listing supplies such as eggs, flour and sugar with their prices.',
            }}
            second={{
              src: '/screens/shared-2.webp',
              alt: 'Monthly bills: rent of 9,000 pesos a month works out to 15 pesos per unit.',
            }}
          />
        </Feature>

        <Feature
          tinted
          title="Three ways to set a price"
          body="Markup, profit margin or a fixed profit: compare them side by side and pick the one that makes sense for you. Not sure how they differ? A short explanation is built in, with real numbers."
          points={[
            'Round prices up to a clean number, like the next ₱5',
            'Save the price you actually charge, separate from the suggestions',
            'See your profit in pesos and as a percent',
          ]}
        >
          <PhonePair
            first={{
              src: '/screens/pricing-2.webp',
              alt: 'Profit margin chosen for a chocolate cake: suggested price 645 pesos with a profit of 226.87 pesos per unit.',
            }}
            second={{
              src: '/screens/help.webp',
              alt: 'The built-in explanation: a 30 percent profit margin on a 100 peso cost gives 142.86 pesos, not 130.',
            }}
          />
        </Feature>

        <Feature
          phonesFirst
          title="Selling on an app? Cover the fees."
          body="Marketplaces and apps take a cut of every sale. Add where you sell and what they charge, and Pricely raises your price so the cut is covered. You see exactly what the fee costs you on each item."
          points={[
            'Percent fees and fixed fees per item',
            'Switch between in person and online to compare',
            'Set the lowest price you will accept',
          ]}
        >
          <SinglePhone
            src="/screens/fees.webp"
            alt="A brownie box sold on an online marketplace: the screen shows the fees taken and the profit left per unit."
          />
        </Feature>

        <Feature
          tinted
          title="What if my costs go up?"
          body="Flour got more expensive? Try 10% on everything, or on just one cost, and see what happens to your price and your profit before you change anything. Nothing there is saved, so you can play freely."
          points={[
            'See the new suggested price',
            'See what happens if you keep charging your old price',
            'Your saved items never change',
          ]}
        >
          <PhonePair
            first={{
              src: '/screens/sim-1.webp',
              alt: 'The Simulator with all costs set to go up 10 percent for a wash and fold laundry service.',
            }}
            second={{
              src: '/screens/sim-2.webp',
              alt: 'The result: cost per unit rises from 82.70 to 90.97 pesos, and profit drops if the price stays the same.',
            }}
          />
        </Feature>

        {/* INSTALL */}
        <section id="install" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
              <div className="mx-auto flex flex-col items-center gap-3 md:mx-0">
                <Image
                  src="/icon-512.png"
                  alt="The Pricely app icon: a green peso sign on a dark background."
                  width={128}
                  height={128}
                  className="rounded-[1.9rem] ring-1 ring-line shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]"
                />
                <span className="text-sm text-ink-muted">Pricely</span>
              </div>
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Put it on your phone</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                  Pricely is a web app you can install. No app store, no download size to worry about. Once it is
                  installed, it opens like any other app and works offline.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-card p-5">
                    <h3 className="font-bold">Android (Chrome or Brave)</h3>
                    <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-ink-muted marker:text-ink-muted">
                      <li>Open Pricely in your browser.</li>
                      <li>Tap the menu (the three dots or lines).</li>
                      <li>
                        Tap <span className="text-ink">Install app</span>.
                      </li>
                    </ol>
                  </div>
                  <div className="rounded-xl border border-line bg-card p-5">
                    <h3 className="font-bold">iPhone (Safari)</h3>
                    <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-ink-muted marker:text-ink-muted">
                      <li>Open Pricely in Safari.</li>
                      <li>Tap the Share button.</li>
                      <li>
                        Tap <span className="text-ink">Add to Home Screen</span>.
                      </li>
                    </ol>
                  </div>
                </div>
                <div className="mt-8">
                  <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Open Pricely
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LOCAL FIRST */}
        <section className="bg-surface">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 md:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Your numbers stay with you</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Everything you enter is saved on your own device. No account, no sign-up, nothing sent anywhere. Download
              a backup from Settings whenever you like, and restore it on another phone or computer.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16">
          <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Questions</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {FAQ.map((item) => (
                <details key={item.question} className="group py-4">
                  <summary className="flex list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span aria-hidden className="text-xl text-ink-muted transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FEEDBACK (hidden until FEEDBACK_URL is set in src/config.ts) */}
        {FEEDBACK_URL && (
          <section id="feedback" className="bg-surface">
            <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 md:py-24">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Tell me what is confusing</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                Pricely is in beta. If a word does not make sense, a number looks wrong, or you want it to do something
                else, I would like to hear it.
              </p>
              <div className="mt-8">
                <a href={FEEDBACK_URL} className="btn-secondary" target="_blank" rel="noopener noreferrer">
                  Give feedback
                </a>
              </div>
            </div>
          </section>
        )}

        {/* FINAL CALL */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 md:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{TAGLINE}</h2>
            <div className="mt-8">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Open Pricely
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-ink-muted sm:px-6">
          <span>© 2026 Pricely</span>
          <a href="#top" className="hover:text-ink">
            Back to top
          </a>
        </div>
      </footer>
    </>
  )
}
