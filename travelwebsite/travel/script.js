const places = [
  {
    name: "Kashmir",
    image: "kashmir.jpg",
    description: "Heaven on Earth, known for its snow-covered mountains and lush green valleys.",
    details: [
      { name: "Srinagar", image: "srinagar.jpg" },
      { name: "Gulmarg", image: "gulmarg.jpg" },
      { name: "Pahalgam", image: "pahalgaam.jpg" },
      { name: "Sonmarg", image: "sonmarg.jpg" },
      { name: "Betaab Valley", image: "betaab.webp" },
      { name: "Dal Lake", image: "dal lake.jpg" },
      { name: "Shankaracharya Temple", image: "Shankaracharyatemple.webp" },
      { name: "Nishat Bagh", image: "nishant.jpg" },
      { name: "Aru Valley", image: "AruValley.webp" },
      { name: "Yusmarg", image: "yusmarg.webp" }
    ]
  },
  {
    name: "Ooty",
    image: "ooty.jpg",
    description: "The Queen of Hill Stations, known for its botanical gardens, lakes, and toy train.",
    details: [
      { name: "Ooty Lake", image: "ooty.jpg" },
      { name: "Doddabetta Peak", image: "doddabetta.jpg" },
      { name: "Botanical Garden", image: "botanical.jpg" },
      { name: "Tea Factory", image: "tea.webp" },
      { name: "Pykara Falls", image: "pykara.jpg" },
      { name: "Rose Garden", image: "rose.jpg" },
      { name: "Avalanche Lake", image: "avalanche.jpg" },
      { name: "Shooting Point", image: "shooting.webp" },
      { name: "Thread Garden", image: "thread.webp" },
      { name: "Stone House", image: "stone.jpeg" }
    ]
  },
  {
    name: "Goa Beaches",
    image: "goa.jpg",
    description: "The party capital of India, famous for its beaches, nightlife, and Portuguese architecture.",
    details: [
      { name: "Baga Beach", image: "baga.webp" },
      { name: "Calangute Beach", image: "calangute.webp" },
      { name: "Anjuna Beach", image: "arjuna.jpg" },
      { name: "Vagator Beach", image: "vagator.jpg" },
      { name: "Palolem Beach", image: "Palolem.jpg" },
      { name: "Colva Beach", image: "colva.jpg" },
      { name: "Miramar Beach", image: "miramar.jpg" },
      { name: "Arambol Beach", image: "arambol.webp" },
      { name: "Butterfly Beach", image: "butterfly.jpg" },
      { name: "Dona Paula", image: "dona.jpg" }
    ]
  },
  {
    name: "Chandrataal",
    image: "chandrataaal.jpg",
    description: "A crescent-shaped lake in Himachal Pradesh, offering breathtaking views and clear waters.",
    details: [
      { name: "Chandrataal Lake", image: "chandrataal.jpg" },
      { name: "Kunzum Pass", image: "kunzum.jpg" },
      { name: "Spiti Valley", image: "spitti.jpg" },
      { name: "Baralacha La", image: "baralacha.jpg" },
      { name: "Suraj Tal", image: "suraj.jpg" },
      { name: "Batal Village", image: "batal.webp" },
      { name: "Samudri Tapu", image: "samudri.webp" },
      { name: "Chhota Dara", image: "daraa.jpg" },
      { name: "Lahaul Valley", image: "lahaul.webp" },
      { name: "Losar Village", image: "losar.jpg" }
    ]
  },
  {
    name: "Ladakh",
    image: "ladakh.webp",
    description: "Famous for its high-altitude deserts, Buddhist monasteries, and mountain landscapes.",
    details: [
      { name: "Pangong Lake", image: "pangong.jpg" },
      { name: "Nubra Valley", image: "nubra.webp" },
      { name: "Leh Palace", image: "leh.jpg" },
      { name: "Magnetic Hill", image: "magnetic.webp" },
      { name: "Zanskar Valley", image: "zanskar.jpg" },
      { name: "Khardung La", image: "khardung.webp" },
      { name: "Tso Moriri", image: "tso.jpeg" },
      { name: "Diskit Monastery", image: "diskit.jpg" },
      { name: "Shey Palace", image: "shey.webp" },
      { name: "Spituk Gompa", image: "spituk.jpg" }
    ]
  },
  {
    name: "Darjeeling",
    image: "darjeeling.jpg",
    description: "Queen of the Hills, known for its tea gardens and stunning views of the Himalayas.",
    details: [
      { name: "Tiger Hill", image: "tiger.png" },
      { name: "Batasia Loop", image: "batasia.jpg" },
      { name: "Himalayan Railway", image: "railway.jpg" },
      { name: "Peace Pagoda", image: "peace.jpg" },
      { name: "Rock Garden", image: "rock.jpg" },
      { name: "Tea Gardens", image: "tea.webp" },
      { name: "Ghum Monastery", image: "ghum'.jpg" },
      { name: "Zoological Park", image: "park.jpg" },
      { name: "Observatory Hill", image: "obs.webp" },
      { name: "Mahakal Temple", image: "mahakal.webp" }
    ]
  }
];

const container = document.getElementById("places-container");

places.forEach(place => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${place.image}" alt="${place.name}" />
    <div class="card-content">
      <h2 class="card-title">${place.name}</h2>
      <p class="card-description">${place.description}</p>
    </div>
  `;

  card.addEventListener("click", () => {
    const newWindow = window.open();
    if (newWindow) {
      const content = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>${place.name} - Top Places</title>
          <style>
            body {
              font-family: sans-serif;
              background: #1e3d59;
              margin: 0;
              padding: 0;
            }
            header {
              background-color: #0f4c75;
              padding: 20px 0;
              text-align: center;
              color: white;
            }
            header h1 {
              margin: 0;
              font-size: 2rem;
            }
            .places-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
              padding: 30px;
            }
            .place {
              background: #e6f0fa; /* light bluish card */
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              padding: 10px;
              text-align: center;
              transition: transform 0.3s;
            }
            .place:hover {
              transform: scale(1.03);
            }
            .place img {
              width: 100%;
              height: 180px;
              object-fit: cover;
              border-radius: 6px;
            }
            .place h3 {
              margin-top: 10px;
              font-size: 1.1rem;
              color: #333;
            }
          </style>
        </head>
        <body>
          <header>
            <h1>Top 10 Places to Visit in ${place.name}</h1>
          </header>
          <div class="places-grid">
            ${place.details.map(loc => `
              <div class="place">
                <img src="${loc.image}" alt="${loc.name}">
                <h3>${loc.name}</h3>
              </div>
            `).join('')}
          </div>
        </body>
        </html>
      `;
      newWindow.document.write(content);
      newWindow.document.close();
    }
  });

  container.appendChild(card);
});
