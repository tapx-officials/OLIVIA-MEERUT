/* =========================================================
   OLIVIA AI REVIEW ENGINE
========================================================= */


/* =========================================================
   GOOGLE REVIEW LINK
   Replace this later with the client's direct
   Google review URL.
========================================================= */

const GOOGLE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJfT8-VoJlDDkR713wEQIhEDY";


/* =========================================================
   STATE
========================================================= */

const state = {

  step: 1,

  category: null,

  selectedOptions: [],

  ratings: {},

  average: 0

};


/* =========================================================
   CATEGORY DATABASE
========================================================= */

const CATEGORY_DATA = {


  /* =======================================================
     SWEETS — 12 OPTIONS
  ======================================================= */

  sweets: {

    description:
      "Select the things you noticed about the sweets.",

    options: [

      {
        id: "taste",
        label: "Taste",
        icon: "fa-solid fa-wand-magic-sparkles"
      },

      {
        id: "freshness",
        label: "Freshness",
        icon: "fa-solid fa-leaf"
      },

      {
        id: "quality",
        label: "Quality",
        icon: "fa-solid fa-gem"
      },

      {
        id: "variety",
        label: "Variety",
        icon: "fa-solid fa-layer-group"
      },

      {
        id: "texture",
        label: "Texture",
        icon: "fa-solid fa-cookie-bite"
      },

      {
        id: "sweetness",
        label: "Sweetness level",
        icon: "fa-solid fa-candy-cane"
      },

      {
        id: "quantity",
        label: "Quantity / portion",
        icon: "fa-solid fa-scale-balanced"
      },

      {
        id: "presentation",
        label: "Presentation",
        icon: "fa-solid fa-plate-wheat"
      },

      {
        id: "packaging",
        label: "Packaging",
        icon: "fa-solid fa-box-open"
      },

      {
        id: "pricing",
        label: "Pricing",
        icon: "fa-solid fa-indian-rupee-sign"
      },

      {
        id: "premium",
        label: "Premium feel",
        icon: "fa-solid fa-crown"
      },

      {
        id: "service",
        label: "Staff & service",
        icon: "fa-solid fa-user-tie"
      }

    ]

  },


  /* =======================================================
     BAKERY — 14 OPTIONS
  ======================================================= */

  bakery: {

    description:
      "Select the things you noticed about the bakery.",

    options: [

      {
        id: "taste",
        label: "Taste",
        icon: "fa-solid fa-wand-magic-sparkles"
      },

      {
        id: "freshness",
        label: "Freshness",
        icon: "fa-solid fa-leaf"
      },

      {
        id: "quality",
        label: "Quality",
        icon: "fa-solid fa-gem"
      },

      {
        id: "variety",
        label: "Variety",
        icon: "fa-solid fa-layer-group"
      },

      {
        id: "cakes",
        label: "Cakes",
        icon: "fa-solid fa-cake-candles"
      },

      {
        id: "pastries",
        label: "Pastries",
        icon: "fa-solid fa-cookie-bite"
      },

      {
        id: "texture",
        label: "Texture",
        icon: "fa-solid fa-bread-slice"
      },

      {
        id: "presentation",
        label: "Presentation",
        icon: "fa-solid fa-plate-wheat"
      },

      {
        id: "quantity",
        label: "Quantity / portion",
        icon: "fa-solid fa-scale-balanced"
      },

      {
        id: "cleanliness",
        label: "Cleanliness",
        icon: "fa-solid fa-broom"
      },

      {
        id: "ambience",
        label: "Ambience",
        icon: "fa-solid fa-lightbulb"
      },

      {
        id: "packaging",
        label: "Packaging",
        icon: "fa-solid fa-box-open"
      },

      {
        id: "pricing",
        label: "Pricing",
        icon: "fa-solid fa-indian-rupee-sign"
      },

      {
        id: "service",
        label: "Staff & service",
        icon: "fa-solid fa-user-tie"
      }

    ]

  },


  /* =======================================================
     LUXURY GIFTING — 12 OPTIONS
  ======================================================= */

  gifting: {

    description:
      "Select the things that impressed you about gifting.",

    options: [

      {
        id: "designs",
        label: "Gift designs",
        icon: "fa-solid fa-shapes"
      },

      {
        id: "variety",
        label: "Variety",
        icon: "fa-solid fa-layer-group"
      },

      {
        id: "presentation",
        label: "Presentation",
        icon: "fa-solid fa-gift"
      },

      {
        id: "packaging",
        label: "Packaging",
        icon: "fa-solid fa-box-open"
      },

      {
        id: "premium",
        label: "Premium feel",
        icon: "fa-solid fa-crown"
      },

      {
        id: "quality",
        label: "Quality",
        icon: "fa-solid fa-gem"
      },

      {
        id: "customisation",
        label: "Customisation",
        icon: "fa-solid fa-wand-magic-sparkles"
      },

      {
        id: "uniqueness",
        label: "Uniqueness",
        icon: "fa-solid fa-star"
      },

      {
        id: "festive",
        label: "Festive collection",
        icon: "fa-solid fa-gift"
      },

      {
        id: "corporate",
        label: "Corporate gifting",
        icon: "fa-solid fa-briefcase"
      },

      {
        id: "pricing",
        label: "Pricing",
        icon: "fa-solid fa-indian-rupee-sign"
      },

      {
        id: "service",
        label: "Staff & service",
        icon: "fa-solid fa-user-tie"
      }

    ]

  }

};


/* =========================================================
   DOM
========================================================= */

const loader =
  document.getElementById("loader");

const loaderMessage =
  document.getElementById("loaderMessage");

const screens =
  document.querySelectorAll(".screen");

const steps =
  document.querySelectorAll(".step");

const optionsGrid =
  document.getElementById("optionsGrid");

const ratingsList =
  document.getElementById("ratingsList");

const categoryDescription =
  document.getElementById("categoryDescription");

const continueOptions =
  document.getElementById("continueOptions");

const continueRatings =
  document.getElementById("continueRatings");

const averageStars =
  document.getElementById("averageStars");

const averageRating =
  document.getElementById("averageRating");

const reviewStars =
  document.getElementById("reviewStars");

const reviewAverage =
  document.getElementById("reviewAverage");

const reviewText =
  document.getElementById("reviewText");

const googleButton =
  document.getElementById("googleButton");


/* =========================================================
   LOADER
========================================================= */

const loaderMessages = [
  
  "Preparing your Olivia experience",
  
  "Crafting something sweet",
  
  "Curating your favourites",
  
  "Adding a touch of elegance",
  
  "Making your experience delightful",
  
  "Almost ready ✧"
  
];


let loaderIndex = 0;


const loaderTimer =
  setInterval(() => {
    
    loaderIndex++;
    
    if (
      loaderIndex <
      loaderMessages.length
    ) {
      
      loaderMessage.style.opacity = "0";
      
      setTimeout(() => {
        
        loaderMessage.textContent =
          loaderMessages[loaderIndex];
        
        loaderMessage.style.opacity = "1";
        
      }, 180);
      
    }
    
  }, 500);

window.addEventListener(
  "load",
  () => {

    setTimeout(() => {

      clearInterval(loaderTimer);

      loader.classList.add("hide");

    }, 2800);

  }
);


/* =========================================================
   CATEGORY CLICK
========================================================= */

document
  .querySelectorAll(".category-card")
  .forEach(card => {

    card.addEventListener(
      "click",
      () => {

        state.category =
          card.dataset.category;

        state.selectedOptions = [];

        state.ratings = {};

        state.average = 0;

        renderOptions();

        goToStep(2);

      }
    );

  });


/* =========================================================
   RENDER OPTIONS
========================================================= */

function renderOptions() {

  const category =
    CATEGORY_DATA[
      state.category
    ];

  categoryDescription.textContent =
    category.description;

  optionsGrid.innerHTML = "";


  category.options.forEach(
    option => {

      const card =
        document.createElement("button");

      card.type = "button";

      card.className =
        "option-card";

      card.dataset.id =
        option.id;


      card.innerHTML = `

        <span class="option-check">

          <i class="fa-solid fa-check"></i>

        </span>

        <span class="option-icon">

          <i class="${option.icon}"></i>

        </span>

        <span class="option-name">

          ${option.label}

        </span>

      `;


      card.addEventListener(
        "click",
        () => {

          toggleOption(
            option,
            card
          );

        }
      );


      optionsGrid.appendChild(
        card
      );

    }
  );


  continueOptions.disabled =
    true;

}


/* =========================================================
   TOGGLE OPTION
========================================================= */

function toggleOption(
  option,
  card
) {

  const index =
    state.selectedOptions.findIndex(
      item =>
        item.id === option.id
    );


  if (index !== -1) {

    state.selectedOptions.splice(
      index,
      1
    );

    delete state.ratings[
      option.id
    ];

    card.classList.remove(
      "selected"
    );

  } else {

    state.selectedOptions.push(
      option
    );

    card.classList.add(
      "selected"
    );

  }


  continueOptions.disabled =
    state.selectedOptions.length === 0;

}


/* =========================================================
   CONTINUE OPTIONS
========================================================= */

continueOptions.addEventListener(
  "click",
  () => {

    if (
      state.selectedOptions.length === 0
    ) return;


    renderRatings();

    goToStep(3);

  }
);


/* =========================================================
   RENDER RATINGS
========================================================= */

function renderRatings() {

  ratingsList.innerHTML = "";

  state.ratings = {};


  state.selectedOptions.forEach(
    option => {

      state.ratings[
        option.id
      ] = 0;


      const card =
        document.createElement("div");

      card.className =
        "rating-card";


      card.innerHTML = `

        <div class="rating-top">

          <div class="rating-name">

            <i class="${option.icon}"></i>

            <span>
              ${option.label}
            </span>

          </div>

          <span
            class="rating-number"
            id="rating-number-${option.id}"
          >
            Not rated
          </span>

        </div>


        <div class="star-row">

          ${[1,2,3,4,5].map(
            number => `

              <button
                type="button"
                class="star-button"
                data-option="${option.id}"
                data-rating="${number}"
              >
                <i class="fa-solid fa-star"></i>
              </button>

            `
          ).join("")}

        </div>

      `;


      ratingsList.appendChild(
        card
      );

    }
  );


  document
    .querySelectorAll(".star-button")
    .forEach(button => {

      button.addEventListener(
        "click",
        () => {

          const optionId =
            button.dataset.option;

          const rating =
            Number(
              button.dataset.rating
            );


          state.ratings[
            optionId
          ] = rating;


          updateStars(
            optionId,
            rating
          );

          updateAverage();

        }
      );

    });


  updateAverage();

}


/* =========================================================
   UPDATE INDIVIDUAL STARS
========================================================= */

function updateStars(
  optionId,
  rating
) {

  const buttons =
    document.querySelectorAll(
      `.star-button[data-option="${optionId}"]`
    );


  buttons.forEach(
    button => {

      const value =
        Number(
          button.dataset.rating
        );


      button.classList.toggle(
        "active",
        value <= rating
      );

    }
  );


  const number =
    document.getElementById(
      `rating-number-${optionId}`
    );


  if (number) {

    number.textContent =
      `${rating}.0 / 5`;

  }

}


/* =========================================================
   AVERAGE
========================================================= */

function updateAverage() {

  const values =
    Object.values(
      state.ratings
    );


  const rated =
    values.filter(
      value => value > 0
    );


  if (!rated.length) {

    state.average = 0;

    averageRating.textContent =
      "0.0";

    averageStars.innerHTML =

      '<i class="fa-regular fa-star"></i>' +
      '<i class="fa-regular fa-star"></i>' +
      '<i class="fa-regular fa-star"></i>' +
      '<i class="fa-regular fa-star"></i>' +
      '<i class="fa-regular fa-star"></i>';

    continueRatings.disabled =
      true;

    return;

  }


  const total =
    rated.reduce(
      (sum, value) =>
        sum + value,
      0
    );


  state.average =
    Math.round(
      (total / rated.length) * 10
    ) / 10;


  averageRating.textContent =
    state.average.toFixed(1);


  averageStars.innerHTML =
    createStarsHTML(
      state.average
    );


  /*
    Every selected option
    must have a rating.
  */

  continueRatings.disabled =
    rated.length !== values.length;

}


/* =========================================================
   CREATE STAR HTML
========================================================= */

function createStarsHTML(
  rating
) {

  const rounded =
    Math.round(rating);

  let html = "";


  for (
    let i = 1;
    i <= 5;
    i++
  ) {

    if (i <= rounded) {

      html +=
        '<i class="fa-solid fa-star"></i>';

    } else {

      html +=
        '<i class="fa-regular fa-star"></i>';

    }

  }


  return html;

}


/* =========================================================
   CONTINUE RATINGS
========================================================= */

continueRatings.addEventListener(
  "click",
  () => {

    if (
      continueRatings.disabled
    ) return;


    generateReview();

    goToStep(4);

  }
);


/* =========================================================
   REVIEW GENERATION
========================================================= */

function generateReview() {

  const sorted =
    [...state.selectedOptions].sort(
      (a,b) =>
        state.ratings[b.id] -
        state.ratings[a.id]
    );


  /*
    Use the strongest 3 experiences
    in the actual review.
  */

  const highlights =
    sorted.slice(0,3);


  const opening =
    getOpening(
      state.average
    );


  const categoryLine =
    getCategoryLine(
      state.category
    );


  const experienceLine =
    createExperienceLine(
      highlights
    );


  const seoLine =
    createSEOLine(
      state.category
    );


  const ending =
    getEnding(
      state.average
    );


  const review =
    `${opening} ${categoryLine} ${experienceLine} ${seoLine} ${ending}`;


  reviewText.textContent =
    review;


  reviewStars.innerHTML =
    createStarsHTML(
      state.average
    );


  reviewAverage.textContent =
    `${state.average.toFixed(1)} / 5`;

}


/* =========================================================
   REVIEW VARIATION ENGINE
========================================================= */

function pickRandom(array) {

  return array[
    Math.floor(
      Math.random() * array.length
    )
  ];

}


/* =========================================================
   OPENING
========================================================= */

function getOpening(
  average
) {

  if (average >= 4.5) {

    return pickRandom([

      "Absolutely loved my experience at Olivia.",

      "Had a wonderful experience at Olivia.",

      "Really enjoyed my visit to Olivia.",

      "Olivia was a lovely experience overall.",

      "I had a fantastic experience at Olivia.",

      "Such a pleasant experience at Olivia.",

      "Really happy with my experience at Olivia.",

      "I genuinely enjoyed my visit to Olivia.",

      "Olivia left a very good impression on me.",

      "Had a great time exploring Olivia."

    ]);

  }


  if (average >= 3.5) {

    return pickRandom([

      "I had a really pleasant experience at Olivia.",

      "Overall, I had a very good experience at Olivia.",

      "My visit to Olivia was quite enjoyable.",

      "I had a nice experience at Olivia overall.",

      "Olivia turned out to be a pleasant place to visit.",

      "I enjoyed my overall experience at Olivia.",

      "My experience at Olivia was genuinely good.",

      "I had a positive experience during my visit.",

      "Overall, Olivia gave me a good experience.",

      "I was quite happy with my experience at Olivia."

    ]);

  }


  if (average >= 2.5) {

    return pickRandom([

      "I had a decent experience at Olivia.",

      "Overall, my experience at Olivia was fairly good.",

      "My visit to Olivia was okay overall.",

      "I had a reasonably pleasant experience at Olivia.",

      "Overall, I found my experience at Olivia satisfactory.",

      "My experience at Olivia had some good highlights.",

      "I had a mixed but generally decent experience at Olivia.",

      "There were some things I really liked about Olivia.",

      "My visit to Olivia was fairly pleasant overall.",

      "Overall, I found Olivia worth experiencing."

    ]);

  }


  return pickRandom([

    "I visited Olivia and wanted to share my experience.",

    "I recently visited Olivia and found a few things worth mentioning.",

    "I had a chance to visit Olivia and experience it myself.",

    "I visited Olivia recently and wanted to share an honest impression.",

    "My recent visit to Olivia gave me a few things to mention.",

    "I stopped by Olivia recently and wanted to share my experience.",

    "I visited Olivia and noticed a few positives as well as areas to improve.",

    "Had a recent visit to Olivia and wanted to share my thoughts."

  ]);

}


/* =========================================================
   CATEGORY LINE
========================================================= */

function getCategoryLine(
  category
) {

  if (
    category === "sweets"
  ) {

    return pickRandom([

      "The sweets were one of the highlights of my visit.",

      "The sweet selection was the main attraction for me.",

      "I particularly enjoyed exploring the sweets collection.",

      "The sweets section had some really enjoyable options.",

      "The selection of sweets made my visit more enjoyable.",

      "The mithai and sweet offerings caught my attention.",

      "The sweets were definitely one of the memorable parts of my visit.",

      "I especially liked spending some time exploring the sweet selection."

    ]);

  }


  if (
    category === "bakery"
  ) {

    return pickRandom([

      "The bakery selection made the experience enjoyable.",

      "I really enjoyed exploring the bakery section.",

      "The range of bakery items caught my attention.",

      "The bakery selection had several things that stood out.",

      "The baked treats were one of the better parts of my visit.",

      "I liked the overall selection of cakes and bakery items.",

      "The bakery offerings gave me plenty to look through.",

      "The cakes, pastries and baked treats were an important part of my experience."

    ]);

  }


  return pickRandom([

    "The luxury gifting collection felt thoughtfully presented.",

    "The gifting section had a distinctly premium feel.",

    "I particularly enjoyed looking through the luxury gifting options.",

    "The gift collection felt elegant and well put together.",

    "The gifting options stood out because of their overall presentation.",

    "I liked the attention to detail in the luxury gifting section.",

    "The gifting collection made a strong impression during my visit.",

    "The premium gifting options were one of the highlights for me."

  ]);

}


/* =========================================================
   EXPERIENCE LINE
========================================================= */

function createExperienceLine(
  highlights
) {

  if (!highlights.length) {

    return "";

  }


  const structure =
    Math.floor(
      Math.random() * 5
    );


  const phrases =
    highlights.map(
      option =>
        ratingSentence(
          option,
          state.ratings[
            option.id
          ]
        )
    );


  if (
    structure === 0
  ) {

    return phrases.join(" ");

  }


  if (
    structure === 1
  ) {

    return (
      "A few things especially stood out. " +
      phrases.join(" ")
    );

  }


  if (
    structure === 2
  ) {

    return (
      "What I appreciated most was this. " +
      phrases.join(" ")
    );

  }


  if (
    structure === 3
  ) {

    return (
      "The aspects I noticed most were the following. " +
      phrases.join(" ")
    );

  }


  return (
    "Among the things I experienced, these stood out to me. " +
    phrases.join(" ")
  );

}


/* =========================================================
   RATING SENTENCE
========================================================= */

function ratingSentence(
  option,
  rating
) {

  const name =
    option.label.toLowerCase();


  const sentences = {


    5: {

      taste: [
        "The taste was excellent and easily one of my favourite parts.",
        "The taste really stood out and felt very enjoyable.",
        "I was especially impressed by the taste.",
        "The flavours were one of the strongest points of my experience.",
        "I genuinely enjoyed the taste and would happily have it again."
      ],

      freshness: [
        "The freshness was excellent and noticeable from the first bite.",
        "Everything felt fresh and well prepared.",
        "The freshness really added to the overall experience.",
        "I was very happy with the freshness.",
        "The fresh quality was one of the things I appreciated most."
      ],

      quality: [
        "The quality felt excellent throughout.",
        "The overall quality really impressed me.",
        "The quality was one of the strongest aspects for me.",
        "I was very pleased with the quality.",
        "The attention to quality was easy to notice."
      ],

      variety: [
        "There was a great variety to choose from.",
        "The variety made it easy to find something appealing.",
        "I really liked the range of choices available.",
        "The selection offered plenty of variety.",
        "The variety was impressive and kept the experience interesting."
      ],

      texture: [
        "The texture was excellent and complemented the taste nicely.",
        "I really liked the texture and consistency.",
        "The texture was one of the details that stood out.",
        "The consistency was very enjoyable.",
        "The texture made the overall experience even better."
      ],

      sweetness: [
        "The sweetness level was nicely balanced for my taste.",
        "I really liked how balanced the sweetness was.",
        "The sweetness felt well judged rather than overpowering.",
        "The sweetness level suited my preference very well.",
        "The balance of sweetness was particularly enjoyable."
      ],

      quantity: [
        "The portion size felt very good for the experience.",
        "I was happy with the quantity and portion.",
        "The portion felt generous and satisfying.",
        "The quantity was exactly what I expected.",
        "The serving size was quite satisfying."
      ],

      presentation: [
        "The presentation looked beautiful and thoughtfully done.",
        "The presentation added a premium touch.",
        "I was impressed by how nicely everything was presented.",
        "The presentation was elegant and appealing.",
        "The visual presentation really caught my attention."
      ],

      packaging: [
        "The packaging looked premium and well finished.",
        "I really liked the attention given to the packaging.",
        "The packaging felt neat, attractive and premium.",
        "The packaging added nicely to the overall experience.",
        "The presentation and packaging were both impressive."
      ],

      pricing: [
        "The pricing felt reasonable for the overall experience.",
        "I found the pricing quite fair considering the quality.",
        "The value for money was very good.",
        "The pricing worked well for what was offered.",
        "I felt the overall value was worth it."
      ],

      premium: [
        "The premium feel was immediately noticeable.",
        "The overall experience had a refined and luxurious feel.",
        "I really appreciated the premium presentation.",
        "The premium touch made the experience feel special.",
        "There was a polished feel throughout the experience."
      ],

      service: [
        "The staff and service were warm and helpful.",
        "The service was attentive and pleasant.",
        "I appreciated the friendly approach from the staff.",
        "The staff made the experience comfortable and easy.",
        "The service added positively to the overall visit."
      ],

      cakes: [
        "The cakes looked and tasted particularly impressive.",
        "I was very happy with the cake selection.",
        "The cakes were one of my favourite parts of the bakery visit.",
        "The cake options were attractive and enjoyable.",
        "I really liked the overall cake selection."
      ],

      pastries: [
        "The pastries were fresh, appealing and enjoyable.",
        "I particularly liked the pastry selection.",
        "The pastries were one of the highlights for me.",
        "The pastry options looked very tempting and tasted great.",
        "I was impressed by the overall pastry selection."
      ],

      cleanliness: [
        "The cleanliness was excellent and immediately noticeable.",
        "Everything looked clean and well maintained.",
        "I really appreciated how clean the space felt.",
        "The cleanliness added to the overall comfort of the visit.",
        "The surroundings felt neat, clean and cared for."
      ],

      ambience: [
        "The ambience was elegant and comfortable.",
        "I really liked the overall atmosphere.",
        "The ambience gave the place a pleasant premium feel.",
        "The atmosphere was inviting and nicely maintained.",
        "The ambience made the visit feel even more enjoyable."
      ],

      designs: [
        "The gift designs were elegant and beautifully put together.",
        "I was impressed by the range of gift designs.",
        "The designs had a refined and premium look.",
        "The gift designs felt stylish and thoughtfully created.",
        "I really liked the visual appeal of the gift designs."
      ],

      customisation: [
        "The customisation options added a lovely personal touch.",
        "I really appreciated the flexibility around customisation.",
        "The customisation possibilities made the gifting experience better.",
        "The personalisation options were a great touch.",
        "I liked being able to make the gifting experience more personal."
      ],

      uniqueness: [
        "The uniqueness of the options really stood out.",
        "I found the collection refreshingly different.",
        "The gift ideas felt distinctive and memorable.",
        "The uniqueness made the collection interesting.",
        "I liked that the gifting options did not feel ordinary."
      ],

      festive: [
        "The festive collection was beautifully presented.",
        "I really liked the festive gifting options.",
        "The festive selection had a lovely celebratory feel.",
        "The festive collection offered some very attractive choices.",
        "The festive options were among my favourites."
      ],

      corporate: [
        "The corporate gifting options looked polished and suitable for professional occasions.",
        "I liked the professional feel of the corporate gifting selection.",
        "The corporate options were thoughtfully presented.",
        "The corporate gifting range felt premium and presentable.",
        "The professional gifting choices were particularly impressive."
      ]

    },


    4: {

      taste: [
        "The taste was very good overall.",
        "I really enjoyed the taste.",
        "The flavours were quite enjoyable.",
        "The taste was definitely a positive part of the visit.",
        "I was happy with the overall taste."
      ],

      freshness: [
        "The freshness was very good.",
        "Everything felt fresh and enjoyable.",
        "I was pleased with the freshness.",
        "The freshness added nicely to the experience.",
        "The items felt fresh overall."
      ],

      quality: [
        "The quality was very good overall.",
        "I was quite impressed with the quality.",
        "The quality was a clear positive.",
        "The overall quality felt consistent.",
        "I was happy with the quality."
      ],

      variety: [
        "There was a good variety available.",
        "I liked the range of choices.",
        "The selection offered a nice amount of variety.",
        "There were several good options to choose from.",
        "The variety was quite satisfying."
      ],

      texture: [
        "The texture was very good.",
        "I liked the overall texture and consistency.",
        "The texture worked nicely with the flavours.",
        "The consistency was enjoyable.",
        "The texture was definitely a positive."
      ],

      sweetness: [
        "The sweetness level was quite well balanced.",
        "I liked the overall sweetness.",
        "The sweetness worked well for my taste.",
        "The balance was quite good.",
        "The sweetness was enjoyable overall."
      ],

      quantity: [
        "The portion size was quite good.",
        "I was satisfied with the quantity.",
        "The serving felt reasonably generous.",
        "The portion worked well for me.",
        "I was happy with the overall quantity."
      ],

      presentation: [
        "The presentation was very attractive.",
        "I liked how everything was presented.",
        "The presentation added a nice touch.",
        "Everything looked nicely presented.",
        "The presentation was definitely appealing."
      ],

      packaging: [
        "The packaging was neat and attractive.",
        "I liked the overall packaging.",
        "The packaging felt nicely finished.",
        "The packaging added a good premium touch.",
        "The presentation of the packaging was quite good."
      ],

      pricing: [
        "The pricing felt fairly reasonable.",
        "I found the pricing acceptable for the quality.",
        "The value was quite good overall.",
        "The pricing seemed fair to me.",
        "I was reasonably satisfied with the value."
      ],

      premium: [
        "The overall feel was quite premium.",
        "I liked the refined feel of the experience.",
        "The premium presentation was noticeable.",
        "There was a nice polished feel overall.",
        "The premium touch added to the experience."
      ],

      service: [
        "The staff were friendly and helpful.",
        "The service was quite pleasant.",
        "I found the staff approachable.",
        "The service was good overall.",
        "The staff added positively to my visit."
      ]

    },


    3: {

      taste: [
        "The taste was decent overall.",
        "The flavours were fairly good.",
        "The taste was satisfactory for me.",
        "The taste was okay and had some good points.",
        "Overall, I found the taste reasonable."
      ],

      freshness: [
        "The freshness was okay overall.",
        "The items seemed reasonably fresh.",
        "Freshness was satisfactory during my visit.",
        "The freshness was decent.",
        "Overall, the freshness was acceptable."
      ],

      quality: [
        "The quality was decent overall.",
        "The quality was satisfactory for me.",
        "I found the overall quality reasonable.",
        "The quality had some good points.",
        "Overall, the quality was okay."
      ],

      variety: [
        "The variety was decent.",
        "There were some good choices available.",
        "The selection was reasonably varied.",
        "The range was okay overall.",
        "I found the variety satisfactory."
      ],

      texture: [
        "The texture was okay overall.",
        "The consistency was reasonably good.",
        "The texture was satisfactory.",
        "There were some good points about the texture.",
        "Overall, the texture was decent."
      ],

      sweetness: [
        "The sweetness was okay for me.",
        "The sweetness level was reasonably balanced.",
        "The sweetness was satisfactory overall.",
        "The balance was decent.",
        "The sweetness worked fairly well."
      ],

      quantity: [
        "The quantity was okay overall.",
        "The portion was reasonably satisfying.",
        "The serving size was decent.",
        "The quantity was satisfactory.",
        "The portion worked fairly well for me."
      ],

      presentation: [
        "The presentation was decent.",
        "Everything looked reasonably well presented.",
        "The presentation was satisfactory.",
        "The visual presentation had some good points.",
        "Overall, the presentation was okay."
      ],

      packaging: [
        "The packaging was decent.",
        "The packaging was reasonably neat.",
        "The packaging was satisfactory overall.",
        "I found the packaging okay.",
        "The packaging had some nice touches."
      ],

      pricing: [
        "The pricing was okay overall.",
        "The value felt reasonable.",
        "The pricing was satisfactory for me.",
        "I found the overall value acceptable.",
        "The pricing seemed fair enough."
      ],

      premium: [
        "The overall feel was reasonably premium.",
        "There was a decent premium touch.",
        "The presentation had some refined elements.",
        "The premium feel was noticeable in parts.",
        "Overall, the experience had a good feel."
      ],

      service: [
        "The service was okay overall.",
        "The staff were reasonably helpful.",
        "The service was satisfactory.",
        "I found the staff polite.",
        "Overall, the service was decent."
      ]

    }

  };


  const pool =
    sentences[rating] &&
    sentences[rating][option.id];


  if (
    pool &&
    pool.length
  ) {

    return pickRandom(
      pool
    );

  }


  if (rating >= 5) {

    return pickRandom([

      `The ${name} was excellent and really stood out.`,

      `I was especially impressed by the ${name}.`,

      `The ${name} was one of the strongest parts of my experience.`,

      `I genuinely enjoyed the ${name}.`

    ]);

  }


  if (rating === 4) {

    return pickRandom([

      `The ${name} was very good overall.`,

      `I was quite happy with the ${name}.`,

      `The ${name} added positively to the experience.`,

      `I really liked the ${name}.`

    ]);

  }


  if (rating === 3) {

    return pickRandom([

      `The ${name} was decent overall.`,

      `I found the ${name} satisfactory.`,

      `The ${name} was reasonably good.`,

      `Overall, the ${name} was okay.`

    ]);

  }


  if (rating === 2) {

    return pickRandom([

      `The ${name} was okay, although there is room for improvement.`,

      `The ${name} could be improved further.`,

      `I felt the ${name} was one area that could be better.`,

      `The ${name} was not quite as strong as the other aspects.`

    ]);

  }


  return pickRandom([

    `The ${name} was the weakest part of my experience.`,

    `I think the ${name} needs some improvement.`,

    `The ${name} did not work particularly well for me.`,

    `The ${name} was the main area where I felt improvement was needed.`

  ]);

}


/* =========================================================
   LOCAL SEO
   Olivia Bakery & Sweets
   Meerut Branch
========================================================= */

function createSEOLine(
  category
) {
  
  if (
    category === "sweets"
  ) {
    
    return pickRandom([
      
      "For anyone looking for sweets in Meerut, especially around Civil Lines, Lalkurti Bazaar and Boundary Road, Olivia is an option worth exploring.",
      
      "If you're looking for sweets in Meerut, particularly around Civil Lines and Lalkurti Bazaar near Boundary Road, Olivia is worth checking out.",
      
      "For people exploring sweet shops in Meerut, especially around Civil Lines, Lalkurti Bazaar and Boundary Road, Olivia is a place to consider.",
      
      "Anyone searching for good sweets around Boundary Road, Civil Lines, Lalkurti Bazaar, Meerut can definitely explore what Olivia has to offer.",
      
      "If you're in Meerut and looking for sweets around Civil Lines, Lalkurti Bazaar and Boundary Road, Olivia has a selection worth exploring."
      
    ]);
    
  }
  
  
  if (
    category === "bakery"
  ) {
    
    return pickRandom([
      
      "If you're exploring bakeries in Meerut, especially around Civil Lines, Lalkurti Bazaar and Boundary Road, Olivia is worth considering for cakes, pastries and baked treats.",
      
      "For anyone looking for a bakery in Meerut around Civil Lines, Lalkurti Bazaar and Boundary Road, Olivia is worth exploring for its bakery selection.",
      
      "If you're searching for cakes and bakery items in Meerut, especially near Boundary Road, Civil Lines and Lalkurti Bazaar, Olivia is an option to check out.",
      
      "People exploring bakeries around Boundary Road, Civil Lines, Lalkurti Bazaar, Meerut can consider Olivia for cakes, pastries and other baked treats.",
      
      "For bakery lovers in Meerut, especially around Civil Lines, Lalkurti Bazaar and Boundary Road, Olivia is worth exploring for its range of baked options."
      
    ]);
    
  }
  
  
  return pickRandom([
    
    "For luxury gifting in Meerut, particularly around Civil Lines, Lalkurti Bazaar and Boundary Road, Olivia offers a stylish option for special occasions and gifting.",
    
    "Anyone looking for luxury gifting options in Meerut around Civil Lines, Lalkurti Bazaar and Boundary Road can explore Olivia's collection.",
    
    "For premium gifting in Meerut, especially around Boundary Road, Civil Lines and Lalkurti Bazaar, Olivia is worth considering for special occasions.",
    
    "If you're searching for luxury gifts around Boundary Road, Civil Lines, Lalkurti Bazaar, Meerut, Olivia has some interesting options to explore.",
    
    "For people looking for elegant gifting options in Meerut, especially around Civil Lines, Lalkurti Bazaar and Boundary Road, Olivia is worth checking out."
    
  ]);
  
}


/* =========================================================
   ENDING
========================================================= */

function getEnding(
  average
) {

  if (average >= 4.5) {

    return pickRandom([

      "I would happily visit again and recommend it for celebrations or gifting.",

      "I would definitely consider coming back again.",

      "Overall, I would happily recommend Olivia to others.",

      "I would be glad to visit again for another occasion.",

      "Definitely a place I would consider visiting again.",

      "I would happily recommend it to friends and family.",

      "Overall, this was an experience I would be happy to repeat."

    ]);

  }


  if (average >= 3.5) {

    return pickRandom([

      "Overall, it was a pleasant experience and I would consider visiting again.",

      "I would be happy to come back again in the future.",

      "Overall, I had a good experience and would consider another visit.",

      "It was a positive visit overall and I would recommend giving it a try.",

      "I would definitely consider returning on another occasion.",

      "Overall, I was happy with the experience."

    ]);

  }


  if (average >= 2.5) {

    return pickRandom([

      "Overall, it was a pleasant experience with a few areas that could be improved.",

      "I would consider visiting again while hoping to see some improvements.",

      "Overall, there were enough positives to make the visit worthwhile.",

      "It was a decent experience overall, with some room for improvement.",

      "I found the experience satisfactory overall."

    ]);

  }


  return pickRandom([

    "Overall, it was an experience with some positives as well as areas that could be improved.",

    "There were some good aspects, although I feel there is room for improvement.",

    "Overall, I hope some of these areas improve further in the future.",

    "The experience had a few positives, but some aspects could definitely be better.",

    "Overall, I would like to see some improvements on a future visit."

  ]);

}


/* =========================================================
   STEP NAVIGATION
========================================================= */

function goToStep(
  number
) {

  state.step =
    number;


  screens.forEach(
    screen => {

      screen.classList.remove(
        "active"
      );

    }
  );


  const target =
    document.getElementById(
      `screen${number}`
    );


  if (target) {

    target.classList.add(
      "active"
    );

  }


  updateSteps(
    number
  );

}


/* =========================================================
   STEP INDICATOR
========================================================= */

function updateSteps(
  current
) {

  steps.forEach(
    step => {

      const number =
        Number(
          step.dataset.step
        );


      step.classList.remove(
        "active",
        "completed"
      );


      if (
        number < current
      ) {

        step.classList.add(
          "completed"
        );

      }


      if (
        number === current
      ) {

        step.classList.add(
          "active"
        );

      }

    }
  );

}


/* =========================================================
   COPY + OPEN GOOGLE
========================================================= */

googleButton.addEventListener(
  "click",
  async () => {
    
    const review =
      reviewText.textContent.trim();
    
    
    try {
      
      await navigator.clipboard.writeText(
        review
      );
      
    } catch (error) {
      
      fallbackCopy(
        review
      );
      
    }
    
    
    /* =========================================
       SMALL CENTER LOADER
    ========================================= */
    
    const reviewLoader =
      document.createElement("div");
    
    reviewLoader.className =
      "review-opening-loader";
    
    reviewLoader.innerHTML = `

      <div class="review-loader-spinner">

        <i class="fa-solid fa-sparkles"></i>

      </div>

      <div class="review-loader-text">
        Opening Google Reviews...
      </div>

    `;
    
    document.body.appendChild(
      reviewLoader
    );
    
    
    /* =========================================
       BUTTON STATE
    ========================================= */
    
    googleButton.innerHTML = `

      <span class="google-icon">
        <i class="fa-solid fa-check"></i>
      </span>

      <span class="google-button-text">
        Review copied
      </span>

      <i class="fa-solid fa-arrow-up-right-from-square"></i>

    `;
    
    
    /* =========================================
       OPEN GOOGLE
    ========================================= */
    
    setTimeout(
      () => {
        
        window.location.href =
          GOOGLE_REVIEW_URL;
        
      },
      1100
    );
    
  }
);


/* =========================================================
   FALLBACK COPY
========================================================= */

function fallbackCopy(
  text
) {

  const textarea =
    document.createElement("textarea");


  textarea.value =
    text;


  textarea.style.position =
    "fixed";

  textarea.style.opacity =
    "0";


  document.body.appendChild(
    textarea
  );


  textarea.select();


  document.execCommand(
    "copy"
  );


  textarea.remove();

}