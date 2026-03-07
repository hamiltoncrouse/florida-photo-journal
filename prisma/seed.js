const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const photosToSeed = [
    // St. Augustine - Castillo de San Marcos (3 photos)
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczN-IQGXoGD1s2onmbLWsa-BLAKPL1_kFWwQReHoAQq18PbU03Iu_ChljG_sCB1K2hCdSqKTdE6-GmQ6xca48ueXxXwevmBxknIKpxOfpDQqhPPGbF0I", 
      title: "Castillo Corner", 
      desc: "The majestic coquina walls of Castillo de San Marcos under a clear Florida sky, a silent sentinel of history.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczPGTcmv9DPj9ei6kTafGDN33y7Ql6bMEYu9iWjSVVt5ncep5nGlxpz0ZHwpa9YodLkPOrWPFn_xs_VNpd2vAbylitbW4QitYU5kC3V-PMct0yY-XPyh", 
      title: "Cannon Crew's View", 
      desc: "From the fort's gun deck, reenactors prepare cannons, overlooking Matanzas Bay.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczOQM7DzPUB2uG3zkonK4Orzko217GJvmjMe0ngR8NMLNUqUUJ9zhLVTqZRxfDHFHtKJWCdqKpUmYLFuepnUTnjwP7Yg_7JMbs0Zg-49KI7RZ1uC7Nzs", 
      title: "Watchtower & Moat", 
      desc: "The iconic garita watchtower stands guard, overlooking the grassy moat surrounding the star fort.", 
      loc: "St. Augustine" 
    },

    // St. Augustine - Flagler College / Ponce de León Hotel (4 photos)
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczNE0jkh8g30E-1O1jFfYKcangEBCwNrKmOWXhjZcG1k6HIndlLR1n2FtiMJjZy3E6v_hurX-Ric3jfcVXYIl9WUJzJIEm0jWWv5MMLQ7rU08AQpfMrV", 
      title: "Gilded Dome Rotunda", 
      desc: "The breathtakingly ornate and gilded dome inside the historic Flagler College, a masterpiece of Gilded Age luxury.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczMhMtIVke6gX4ptNS8doBFARjpwz2Zt3FIMfnvPNEszz-ShxTvUzTyRCihBZu9_HFLQReS1qCVbTuQ-vGiulc7lrG7OBBFi1rnNySzd5yXyJecOEfD0", 
      title: "Grand Stair Hall", 
      desc: "Elegant carved wood and arched galleries defining the dramatic central hall of the former Ponce de León Hotel.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczMYlFm-CC1crEz-0LK174-PoF-1tkwzlqpGvPnqQWtUx7bEoSGr9_tMH3cLSlYESHGVIvVJq0CAmLFPF8UAPxVNF5U6nmWCR_IOObxnR1XnnFQKxnFx", 
      title: "Tower & Courtyard", 
      desc: "The distinctive red-tile tower of Flagler College rises above a lush, tropical courtyard.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczNzTdGQYI1V6s9oWXTt6QhJeNcaufMeTIKaU5_804Gs7mGad_xLoQ130BuvmowM8HVxLsly6HIKLAF-qEY4NS-W-ztfvMXWWjfrSeNQLpiTjxzWY8JO", 
      title: "Courtyard Fountain", 
      desc: "A serene fountain amidst the beautiful gardens of Flagler College, offering a peaceful retreat.", 
      loc: "St. Augustine" 
    },

    // St. Augustine - Lightner Museum (3 photos)
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczPZFvAx_Utzpx82TD1WX6Eb1crnlLJvBkaT4_Y2pwv0guwcg7VgcktwrnjhMALTm_fXZmp0djpzRPVGl-QgxLvW14HMH9OnGOVDQWuRrSQ0Vv2Qso_e", 
      title: "Frog Fountain Courtyard", 
      desc: "The whimsical terracotta frog fountain, a focal point of the Lightner Museum's charming courtyard.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczMMK1pmFco-3-Yb-mkAl6tnlAHFsLu-B7TdpqKSHfhprbLCTGzhwwYmHq0tLbtWNJo1WXMzrG3VK7-vdl9vLGjeveF7hirH0AQrMIrivcYSrWHl4vl6", 
      title: "Victorian Treasures", 
      desc: "An elaborate antique desk and other curiosities from the Lightner Museum's extensive collection.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczML-GZpPSLz7DNQvAK1sIddYnJS5MhRkvSz_cCIP__fsDDhxif6GpyKP29tsSgyg9K5h6X1y96messa5yfuY8AyF3ig-4tgZu9AsFH9YGQxKqATX33u", 
      title: "The Alcazar Atrium", 
      desc: "The vast, airy central hall of the Lightner Museum, once the world's largest indoor swimming pool.", 
      loc: "St. Augustine" 
    },

    // St. Augustine - Cathedral & Downtown (2 photos)
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczNcgUuVlpNWL-5LM67RdYZQmioo2IxItaZSQAXKwWTGG4n0T9AHSqhh7qaulnpUD17xEekRLkDq55FRRSjJR-VjORdNCLJcwSKLRgPj4883O_gIsE3j", 
      title: "Cathedral Basilica", 
      desc: "The distinctive bell tower and mission-style facade of the Cathedral Basilica of St. Augustine.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://photos.google.com/share/AF1QipNdGRNWHhXo-8KNvzezPOcTlvwiyoDhYHhnBLgbTFeo_RaDoau24xOlmBbIZJ5Krg/photo/AF1QipM5Lt8Za4tnI3_nzijzf-_CfKo39VAiOYnm4D3i?key=RExUVmlLbm1TVUR5V3ZNUFV2bVg2OEtfcjFUUW93", 
      title: "Historic Street Scene", 
      desc: "A charming view of a cobblestone street in St. Augustine's historic downtown, capturing its old-world feel.", 
      loc: "St. Augustine" 
    },

    // St. Augustine Beach (2 photos)
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczP7TeFcTIQ7JXMZAgTCU6m1c8pZIARdjkPuXom90xBFesERrZf4MPl2DVF5uswDU4Pk7oCJf9hvTyyxSwWvBzT6_iXKCznBsLS2K7EEvzY_O9GKWjoB", 
      title: "Beach Stroll", 
      desc: "A peaceful moment of reflection on the wide sandy expanse of St. Augustine Beach.", 
      loc: "St. Augustine" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczOs2mmkhZHeHMLE6Byoo0JRjNGiGl6KLTJ6rWy-b9dJc0dfA-Sagmkw3_E_wTyiAQ6ejNnSEh282jY0ImDL7JvWQoIjkxgCs-bbcVQ2EDFO-JRoFNGk", 
      title: "Shoreline Peace", 
      desc: "The gentle Atlantic waves meet the soft sands, stretching towards the horizon in quiet tranquility.", 
      loc: "St. Augustine" 
    },

    // Lakeland - Florida Southern College (3 photos)
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczNoXc7xo804H5KO5VWCd9gPdrt5j9dFRSVpxKfEpFxi8_q3XOYs2P9uCZfUZq2zllG4Rt9JgD-BovMnm69eJ5poNvfrbOFYpbJr6eOBsPkvPMNHSpo2", 
      title: "FLW Walkway", 
      desc: "Geometric cantilevered walkways at Florida Southern College, a hallmark of Frank Lloyd Wright's \"Child of the Sun\" architecture.", 
      loc: "Lakeland" 
    },
    { 
      url: "https://lh3.googleusercontent.com/pw/AP1GczOSo5CzzuAbliZe_HFQ6wNuMpXm6B32N2KhxC8aEOg8pTzD-xN8wC5AUam87jE7cqwpkPZjgggnnZYbohw-gfTYaQ48Ge4_yNKvddwRDrNz0DHoMhuQ", 
      title: "The Esplanades", 
      desc: "Modernist geometric structures and reflecting pools on the FSC campus, a masterpiece of architectural geometry.", 
      loc: "Lakeland" 
    },
    { 
      url: "https://photos.google.com/share/AF1QipNdGRNWHhXo-8KNvzezPOcTlvwiyoDhYHhnBLgbTFeo_RaDoau24xOlmBbIZJ5Krg/photo/AF1QipO_n3xju33bnOrSZ6EZdghx6yPKaB891UXq5JTy?key=RExUVmlLbm1TVUR5V3ZNUFV2bVg2OEtfcjFUUW93", 
      title: "Water Dome Symmetry", 
      desc: "The striking circular \"Water Dome\" with its radiating patterns, a signature element of Wright's design.", 
      loc: "Lakeland" 
    }
  ];

  for (const p of photosToSeed) {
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
