export default function IphonePage() {
  return (
    <>
      <div className="min-h-screen w-screen flex flex-col">
        <CardsDemo />
      </div>
    </>
  );
}

export const CardsDemo = () => {
  const items = [
    {
      title: "Apple Trade In",
      description: "Save on a new iPhone with a trade‑in.",
      image:
        "https://www.apple.com/v/iphone/home/cj/images/overview/incentive/trade_in__d4dobu5egm0y_large_2x.jpg",
    },
    {
      title: "Ways to Buy",
      description: "Pay over time, interest‑free.",
      image:
        "https://www.apple.com/v/iphone/home/cj/images/overview/incentive/buy__gdo4oaj4ekmm_large_2x.jpg",
    },
    {
      title: "Carroer Deals at Apple",
      description: "Get up to $800⁠–⁠$1100 in credit on a new iPhone after trade‑in.",
      image:
        "https://www.apple.com/v/iphone/home/cj/images/overview/incentive/carrier__dllu07ktiuaa_large_2x.jpg",
    },
    {
      title: "Personal Setup",
      description: "Meet your new iPhone with Personal Setup.",
      image:
        "https://www.apple.com/v/iphone/home/cj/images/overview/incentive/setup__d177om0fsqs2_large_2x.jpg",
    },
    {
      title: "Delivery and Pickup",
      description: "Get flexible delivery and easy pickup.",
      image:
        "https://www.apple.com/v/iphone/home/cj/images/overview/incentive/deliver__by32yxmh41ma_large_2x.jpg",
    },
    {
      title: "Guided Shopping",
      description: "Shop live with a Specialist.",
      image:
        "https://www.apple.com/v/iphone/home/cj/images/overview/incentive/specialist__bxk6m5pp2k3m_large_2x.jpg",
    },
    {
      title: "Apple Store App",
      description: "Explore a shopping experience designed around you.",
      image:
        "https://www.apple.com/v/iphone/home/cj/images/overview/incentive/app__evu5fxqoamye_large_2x.jpg",
    },
  ];

  return (
    <div className="w-full overflow-hidden py-32">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-5xl font-semibold tracking-tight">
          Get to know your iPhone.
        </h2>
      </div>

      <div className={`flex gap-4 overflow-x-auto pb-2 `}>
        {items.map((item: any, index) => (
          <div
            key={item.title}
            className="rounded-3xl h-180 w-100 shrink-0 overflow-hidden"
          >
            <img src={item.image} alt={item.title} />
          </div>
        ))}
      </div>
    </div>
  );
};

/**
  inspo-url: https://www.apple.com/iphone/

 */
