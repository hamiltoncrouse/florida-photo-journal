const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const photos = [
    // St. Augustine - Castillo
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczN-IQGXoGD1s2onmbLWsa-BLAKPL1_kFWwQReHoAQq18PbU03Iu_ChljG_sCB1K2hCdSqKTdE6-GmQ6xca48ueXxXwevmBxknIKpxOfpDQqhPPGbF0I", 
      title: "Castillo Corner", 
      desc: "The timeless coquina walls of Castillo de San Marcos.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczO61Xwbi77_0YcU-iDLQgyxcxk2as5brleZ84khyRnm0mYzcwqAMXWBHq047JVhBGnEzIepbggCu0eAEsg3Oj576ecodIyv-NjiDGwxvQmTIgks6XCS", 
      title: "The Gun Deck", 
      desc: "Spectators gathering near the sentry tower for the cannon demonstration.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczPDrygt8BGWBbk9JQ5OqUUFmDQq8W_FnDKYZD3AVVwahyXtUmcU3EDuCs7Upr0B8rFsygj1xVQR-5LrBpHfLVwt6Fzy4tDnnPN6h4lUSuMMKT-xy1Vh", 
      title: "Cannon Crew", 
      desc: "Reenactors preparing the guns on the wooden platform overlooking the bay.", 
      loc: "St. Augustine" 
    },

    // St. Augustine - Flagler / Lightner
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczNE0jkh8g30E-1O1jFfYKcangEBCwNrKmOWXhjZcG1k6HIndlLR1n2FtiMJjZy3E6v_hurX-Ric3jfcVXYIl9WUJzJIEm0jWWv5MMLQ7rU08AQpfMrV", 
      title: "Gilded Dome", 
      desc: "The magnificent rotunda of the former Ponce de León Hotel.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczPZFvAx_Utzpx82TD1WX6Eb1crnlLJvBkaT4_Y2pwv0guwcg7VgcktwrnjhMALTm_fXZmp0djpzRPVGl-QgxLvW14HMH9OnGOVDQWuRrSQ0Vv2Qso_e", 
      title: "Frog Fountain", 
      desc: "The iconic fountain in the Lightner Museum courtyard.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczML-GZpPSLz7DNQvAK1sIddYnJS5MhRkvSz_cCIP__fsDDhxif6GpyKP29tsSgyg9K5h6X1y96messa5yfuY8AyF3ig-4tgZu9AsFH9YGQxKqATX33u", 
      title: "The Atrium", 
      desc: "Inside the grand hall of the historic Alcazar Hotel.", 
      loc: "St. Augustine" 
    },

    // St. Augustine - Cathedral / Downtown
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczNcgUuVlpNWL-5LM67RdYZQmioo2IxItaZSQAXKwWTGG4n0T9AHSqhh7qaulnpUD17xEekRLkDq55FRRSjJR-VjORdNCLJcwSKLRgPj4883O_gIsE3j", 
      title: "Cathedral Tower", 
      desc: "The bell tower of America's oldest parish rising over the trees.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczOGTmWw_60WKHpxO1Z4w5T5x1KiDjFJhdTXhPgSgO2GKSE1g1oGM9sH7G4pqSGf_XZ7ocVdSavsipYBNpaJNGs6fgo9rdy5PbdD9yAXXnsggaYOCZiZ", 
      title: "Beach Solitude", 
      desc: "A quiet moment on the sands of St. Augustine Beach.", 
      loc: "St. Augustine" 
    },

    // St. Augustine Beach
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczP7TeFcTIQ7JXMZAgTCU6m1c8pZIARdjkPuXom90xBFesERrZf4MPl2DVF5uswDU4Pk7oCJf9hvTyyxSwWvBzT6_iXKCznBsLS2K7EEvzY_O9GKWjoB", 
      title: "Shoreline Peace", 
      desc: "The soft sands and Atlantic waves of St. Augustine Beach.", 
      loc: "St. Augustine" 
    },

    // Lakeland - FSC
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczNoXc7xo804H5KO5VWCd9gPdrt5j9dFRSVpxKfEpFxi8_q3XOYs2P9uCZfUZq2zllG4Rt9JgD-BovMnm69eJ5poNvfrbOFYpbJr6eOBsPkvPMNHSpo2", 
      title: "FLW Architecture", 
      desc: "Frank Lloyd Wright's 'Child of the Sun' masterpieces in Lakeland.", 
      loc: "Lakeland" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczOSo5CzzuAbliZe_HFQ6wNuMpXm6B32N2KhxC8aEOg8pTzD-xN8wC5AUam87jE7cqwpkPZjgggnnZYbohw-gfTYaQ48Ge4_yNKvddwRDrNz0DHoMhuQ", 
      title: "The Esplanades", 
      desc: "Modernist geometric structures and reflecting pools on the FSC campus.", 
      loc: "Lakeland" 
    }
  ];

  for (const p of photos) {
    const existing = await prisma.photo.findFirst({
      where: { url: p.url }
    });

    if (existing) {
      console.log(`Updating ${p.title}...`);
      await prisma.photo.update({
        where: { id: existing.id },
        data: {
          title: p.title,
          desc: p.desc,
          loc: p.loc
        }
      });
    } else {
      console.log(`Creating ${p.title}...`);
      await prisma.photo.create({ data: p });
    }
  }
  console.log("Seed/Update complete.");
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
