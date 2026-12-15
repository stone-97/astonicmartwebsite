export interface AdSection {
    type:
    | 'text'
    | 'image'
    | 'gallery'
    | 'video'
    | 'features'
    | 'applications'
    | 'cta';

    title?: string;
    text?: string;
    image?: string;
    images?: string[];
    video?: string;
    items?: string[];
}


export interface RelatedProduct {
    name: string;
    image: string;
    images?: string[];
    video?: string;
    description?: string;
    highlights?: string[];
    oldPrice: number;
    price: number;

    options?: AdProductOption[];

    
}

export interface AdApplication {
    title: string;
    image: string;
}

export interface AdProductOption {
    option: string;
    price: number;
}

export interface AdProduct {
    slug: string;
    name: string;
    headline: string;
    subheadline: string;
    introImage?: string;
    introLabel?: string;
    introTitle?: string;
    introParagraphs?: string[];
    introPoints?: string[];

    image: string;

    heroImages?: {
        image: string;
        label: string;
    }[];
    images: string[];

    oldPrice?: number;
    price: number;

    options: AdProductOption[];

    promoText: string;
    deliveryText: string;
    urgencyText: string;
    relatedProducts?: RelatedProduct[];
    boxContents: string[];

    usageImages: string[];

    applications: AdApplication[];

    workSteps: {
        title: string;
        description: string;
    }[];


    features: {
        title: string;
        description: string;
    }[];

    video: string;

    orderTitle: string;
    orderDescription: string;
    orderWarning: string;

    helpTitle: string;
    helpText: string;
    deliveryInfo: string;

    sections: AdSection[];
}


export const AD_PRODUCTS: AdProduct[] = [


    // laser level
    {
        slug: 'laser-level',
        name: '360° 16-Line Green Laser Level',

        headline: 'Build Straight. Build Fast. Build Like a Pro.',

        subheadline:
            'Get accurate horizontal and vertical laser lines for construction, tiling, ceiling installation and other demanding jobs.',
       
        introLabel: 'BUILT FOR ACCURATE WORK',

        introTitle:
            'Make Your Layout Work Faster And More Precise',

        introParagraphs: [
            'Stop relying only on tape measurements and repeated manual checks when setting out your work. This 360° green laser level gives you visible horizontal and vertical reference lines to help you position, align and install with greater confidence.',

            'It is suitable for construction, tiling, ceiling work, partitioning, cabinetry, flooring and other jobs where straight and properly aligned lines matter.'
        ],

        introPoints: [
            'Full-area laser line coverage',
            'Easy-to-see green laser projection',
            'Self-leveling for faster setup'
        ],
        
        image:
            'assets/img/ad-products/laser-level/main.jpg',

        introImage:
            'https://res.cloudinary.com/taus5tit/image/upload/v1791121958/dewalt_laser_level-2_syoyrj.jpg',

        heroImages: [
            {
                image: 'https://res.cloudinary.com/taus5tit/image/upload/v1791118063/dewalt_laser_level_zs8tts.jpg',
                label: 'DeWalt Laser'
            },
            {
                image: 'https://res.cloudinary.com/taus5tit/image/upload/v1791118166/bosch_laser_level_fbhoes.jpg',
                label: 'Bosch Laser'
            },
          
        ],

        images: [
            'https://res.cloudinary.com/taus5tit/image/upload/v1791578821/bosch_laser_level-10_jtvf1g.png',
           'https://res.cloudinary.com/taus5tit/image/upload/v1791327334/dewalt_laser_level-7_elzwtw.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791144604/laser_level_ibycuv.avif',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791327333/dewalt_laser_level-8_qtrsdz.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791143090/bosch_laser_level-4_jryowb.png',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791144642/bosch_laser_level-2_snnfyq.png',
        ],


        oldPrice: 150000,
        price: 130000,

        options: [
            {
                option: '1 Box – Bosch',
                price: 130000
            },

            {
                option: '1 Box – DeWalt',
                price: 130000
            },

              {
                option: '1 Box – Makita',
                price: 130000
            },

            {
                option: '2 Boxes – DeWalt',
                price: 250000
            },


            {
                option: '2 Boxes – Bosch',
                price: 250000
            },


            {
                option: '2 Boxes – Makita',
                price: 250000
            },

        ],

        promoText: 'LIMITED TIME OFFER',

        deliveryText:
            'Nationwide delivery available across Nigeria.',

        urgencyText:
            'Limited stock available at this promotional price.',

        boxContents: [
            'Laser Level',
            'Laser Target',
            'Charging Cable',
            'Carrying Case',
            'User Manual'
        ],

        usageImages: [
            'https://res.cloudinary.com/taus5tit/image/upload/v1791148449/dewalt_laser_level-6_jw7sf4.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791147496/dewalt_laser_level-5_igbp6l.avif',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791147495/dewalt_laser_level-4_ztzmr5.jpg'
        ],

        applications: [
            {
                title: 'Tile Laying',
                image: ''
            },
            {
                title: 'Floor Installation',
                image: ''
            },
            {
                title: 'Ceiling Construction',
                image: ''
            },
            {
                title: 'Cabinet Installation',
                image: ''
            },
            {
                title: 'Wall Painting',
                image: ''
            },
            {
                title: 'Door & Window Installation',
                image: ''
            },
            {
                title: 'Interior Decoration',
                image: ''
            },
            {
                title: 'Construction Projects',
                image: ''
            }
        ],

        workSteps: [
            {
                title: 'Position',
                description: 'Place the laser where it gives you the best reference for the area you are working on.'
            },
            {
                title: 'Align',
                description: 'Use the projected lines to establish your horizontal, vertical or layout reference.'
            },
            {
                title: 'Install',
                description: 'Work against the visible reference instead of repeatedly measuring the same points.'
            },
            {
                title: 'Check',
                description: 'Keep your installation visually aligned as you progress through the job.'
            }
        ],

        features: [
            {
                title: '360° laser projection',
                description: 'Provides wide-area laser reference lines to help you work across the space more efficiently.'
            },
            {
                title: 'Bright green laser lines',
                description: 'The green laser lines are designed to provide clear and visible references during your work.'
            },
            {
                title: 'Horizontal and vertical lines',
                description: 'Helps you establish straight horizontal and vertical references for accurate positioning and installation.'
            },
            {
                title: 'Suitable for construction work',
                description: 'Useful for tiling, ceiling work, partitioning, flooring and other construction tasks.'
            },
            {
                title: 'Easy to position and use',
                description: 'Simple setup helps you establish your reference lines quickly before starting the job.'
            },
            {
                title: 'Portable design',
                description: 'Easy to carry between different work areas and job sites.'
            }
        ],
        video:
            'https://youtube.com/shorts/vtUe-Re-qQs?feature=share',

        orderTitle:
            'HOW TO PLACE YOUR ORDER',

        orderDescription:
            'Please fill the form below with your details and our delivery personnel will contact you with your package.',

        orderWarning:
            'PLEASE DO NOT FILL THE FORM IF YOU ARE NOT READY TO RECEIVE AND PAY FOR YOUR PACKAGE.',

        helpTitle:
            'NEED SOME HELP?',

        helpText:
            'Call or WhatsApp our customer care line.',

        deliveryInfo:
            'Nationwide delivery available across Nigeria.',

        sections: [
            {
                type: 'text',
                title: 'Say Goodbye to Measurement Errors',
                text:
                    'Work with clear laser lines that help you achieve accurate alignment and professional results.'
            },

            {
                type: 'applications',
                title: 'Perfect For Different Jobs',
                items: [
                    'Tile laying',
                    'Floor installation',
                    'Ceiling construction',
                    'Cabinet installation',
                    'Wall painting',
                    'Door and window installation',
                    'Interior decoration',
                    'Construction projects'
                ]
            },

            {
                type: 'features',
                title: 'Why Choose This Laser Level',
                items: [
                    '360° laser projection',
                    'Bright green laser lines',
                    'Horizontal and vertical lines',
                    'Suitable for construction work',
                    'Easy to position and use',
                    'Portable design'
                ]
            },

            {
                type: 'video',
                title: 'See It In Action',
                video: ''
            },

            {
                type: 'gallery',
                title: 'Built For Real Job-Sites',
                images: [
                    'assets/img/ad-products/laser-level/image-4.jpg',
                    'assets/img/ad-products/laser-level/image-5.jpg'
                ]
            }
        ]
    },





    // cordless concrete vibrator
    {
        slug: 'concrete-vibrator',
        name: 'Cordless Concrete Vibrator',

        headline: 'Strong Vibration. Faster Concrete Compaction.',

        subheadline:
            'Get more effective concrete compaction with a cordless concrete vibrator designed for construction and concrete work.',

        introLabel: 'POWERFUL CONCRETE COMPACTION',

        introTitle:
            'Compact Concrete More Efficiently',

        introParagraphs: [
            'This cordless concrete vibrator is designed to help remove trapped air from freshly placed concrete and improve concrete compaction during construction work.',

            'Its cordless design makes it easier to move around the job site without being restricted by a power cable.'
        ],

        introPoints: [
            'Strong vibration performance',
            'Cordless operation',
            'Suitable for concrete work'
        ],

        image:
            'https://res.cloudinary.com/taus5tit/image/upload/v1791230314/makita_cordless_vibrator_pfjaxm.jpg',

        introImage:'https://res.cloudinary.com/taus5tit/image/upload/v1791234975/makita_cordless_vibrator-4_dhlrhm.png',

        heroImages: [
            {
                image:'https://res.cloudinary.com/taus5tit/image/upload/v1791871377/dewalt_cordless_poker_vibrator-5_ya2tet.jpg',

                label: 'Dewalt Cordless Concrete Vibrator'
            },
            {
                image: 'https://res.cloudinary.com/taus5tit/image/upload/v1791871347/makita_cordless_vibrator-9_laklqq.jpg',
                label: 'Makita cordless Concrete Vibrator'
            }
        ],

        images: [
            'https://res.cloudinary.com/taus5tit/image/upload/v1791231284/makita_cordless_vibrator-3_spte1m.png',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791230892/makita_cordless_vibrator-2_sfdkp1.png',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791235381/makita_cordless_vibrator-5_teqjyk.webp',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791409578/makita_cordless_vibrator-7_rzr6ma.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791409577/makita_cordless_vibrator-6_fqm732.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791409574/makita_cordless_vibrator-8_yfr3zs.jpg'
            
        ],


        oldPrice: 200000,
        price: 180000,

        options: [
            {
                option: '1 Set – Makita',
                price: 180000
            },
            {
                option: '1 Set – DeWalt',
                price: 180000
            },
            {
                option: '2 Sets – DeWalt',
                price: 350000
            },
            {
                option: '2 sets – Makita',
                price: 350000
            }
        ],


        promoText: 'LIMITED TIME OFFER',

        deliveryText:
            'Nationwide delivery available across Nigeria.',

        urgencyText:
            'Limited stock available.',

        boxContents: [
            'Cordless Concrete Vibrator',
            '2 Batteries',
            'Charger',
            'Flexible Vibrating Hose',
            'Vibrating Head'
        ],

        usageImages: [
            'https://res.cloudinary.com/taus5tit/image/upload/v1791236156/dewalt_cordless_poker_vibrator-2_lffkvi.png',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791236144/dewalt_cordless_poker_vibrator-3_lf4jzy.png',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791236137/dewalt_cordless_poker_vibrator-4_sxbftq.jpg'
        ],

        applications: [
            {
                title: 'Concrete Slabs',
                image: ''
            },
            {
                title: 'Columns',
                image: ''
            },
            {
                title: 'Foundations',
                image: ''
            },
            {
                title: 'Beams',
                image: ''
            },
            {
                title: 'Walls',
                image: ''
            },
            {
                title: 'Construction Projects',
                image: ''
            }
        ],

        workSteps: [
            {
                title: 'Prepare',
                description: 'Prepare the freshly placed concrete and position the vibrator ready for use.'
            },
            {
                title: 'Insert',
                description: 'Insert the vibrating head into the fresh concrete at the appropriate points.'
            },
            {
                title: 'Vibrate',
                description: 'Allow the vibration to help release trapped air and improve concrete compaction.'
            },
            {
                title: 'Move',
                description: 'Move the vibrating head through the concrete systematically to achieve more consistent compaction.'
            }
        ],

        features: [
            {
                title: 'Strong vibration performance',
                description: 'Provides powerful vibration to help compact freshly placed concrete effectively.'
            },
            {
                title: 'Cordless operation',
                description: 'Allows you to work around the job site without being restricted by a power cable.'
            },
            {
                title: 'Two batteries',
                description: 'Comes with two batteries to provide additional flexibility during work.'
            },
            {
                title: 'Includes charger',
                description: 'Includes a charger for charging the supplied batteries.'
            },
            {
                title: 'Flexible vibrating hose',
                description: 'The flexible hose makes it easier to position the vibrating head where it is needed.'
            },
            {
                title: 'Suitable for construction work',
                description: 'Designed for concrete compaction in different construction applications.'
            }
        ],

        video: 'https://youtube.com/shorts/RZv0HWwPkGo?si=nKdMXfF7_gS24atS',

        orderTitle:
            'HOW TO PLACE YOUR ORDER',

        orderDescription:
            'Please fill the form below with your details and our delivery personnel will contact you with your package.',

        orderWarning:
            'PLEASE DO NOT FILL THE FORM IF YOU ARE NOT READY TO RECEIVE AND PAY FOR YOUR PACKAGE.',

        helpTitle:
            'NEED SOME HELP?',

        helpText:
            'Call or WhatsApp our customer care line.',

        deliveryInfo:
            'Nationwide delivery available across Nigeria.',

        sections: [
            {
                type: 'text',
                title: 'Strong Vibration For Better Concrete Compaction',
                text:
                    'Work more efficiently when compacting freshly placed concrete on construction sites.'
            },

            {
                type: 'applications',
                title: 'Perfect For Different Concrete Jobs',
                items: [
                    'Concrete slabs',
                    'Columns',
                    'Foundations',
                    'Beams',
                    'Walls',
                    'Construction projects'
                ]
            },

            {
                type: 'features',
                title: 'Why Choose This Concrete Vibrator',
                items: [
                    'Strong vibration performance',
                    'Cordless operation',
                    'Two batteries',
                    'Includes charger',
                    'Flexible vibrating hose',
                    'Suitable for construction work'
                ]
            },

            {
                type: 'video',
                title: 'See It In Action',
                video: ''
            },

            {
                type: 'gallery',
                title: 'Built For Concrete Work',
                images: [
                    'assets/img/ad-products/concrete-vibrator/image-3.jpg',
                    'assets/img/ad-products/concrete-vibrator/image-4.jpg'
                ]
            }
        ]
    },





    // pressure washers
    {
        slug: 'pressure-washer',
        name: 'INGCO High Pressure Washer',

        headline: 'Powerful Cleaning. Faster Results.',

        subheadline:
            'Remove dirt, mud and grime quickly with an INGCO high pressure washer designed for demanding cleaning jobs.',

        introLabel: 'INGCO POWERFUL CLEANING PERFORMANCE',

        introTitle:
            'Clean Faster With Powerful Pressure',

        introParagraphs: [
            'Remove dirt, mud and grime quickly with an INGCO high pressure washer designed for demanding cleaning jobs.',

            'Get tough cleaning jobs done faster with high-pressure water power for cars, floors, walls, equipment and other surfaces.'
        ],

        introPoints: [
            'High pressure water output',
            'Powerful INGCO cleaning performance',
            'Easy to operate'
        ],

        image:
            'assets/img/ad-products/pressure-washer/main.jpg',

        heroImages: [
            {
                image: 'assets/img/ad-products/pressure-washer/main.jpg',
                label: 'INGCO Pressure Washer'
            },
            {
                image: 'assets/img/ad-products/pressure-washer/image-1.jpg',
                label: 'INGCO Pressure Washer'
            },
            {
                image: 'assets/img/ad-products/pressure-washer/image-2.jpg',
                label: 'INGCO Pressure Washer'
            }
        ],

        introImage:
            'assets/img/ad-products/pressure-washer/main.jpg',

        images: [
            'assets/img/ad-products/pressure-washer/image-1.jpg',
            'assets/img/ad-products/pressure-washer/image-2.jpg',
            'assets/img/ad-products/pressure-washer/image-3.jpg'
        ],

        oldPrice: 250000,
        price: 220000,

        options: [
            {
                option: '1 Unit – 2800W',
                price: 550000
            },
            {
                option: '1 Unit – 2000W',
                price: 235000
            },
            {
                option: '1 Unit – 1500W',
                price: 175000
            }
        ],

        promoText: 'LIMITED TIME OFFER',

        deliveryText:
            'Nationwide delivery available across Nigeria.',

        urgencyText:
            'Limited stock available at this promotional price.',

        boxContents: [
            'INGCO Pressure Washer',
            'High Pressure Hose',
            'Spray Gun',
            'Nozzle',
            'Water Inlet Connector',
            'User Manual'
        ],

        usageImages: [
            'assets/img/ad-products/pressure-washer/image-4.jpg',
            'assets/img/ad-products/pressure-washer/image-5.jpg'
        ],

        applications: [
            {
                title: 'Car Washing',
                image: ''
            },
            {
                title: 'House Cleaning',
                image: ''
            },
            {
                title: 'Floor Cleaning',
                image: ''
            },
            {
                title: 'Wall Cleaning',
                image: ''
            },
            {
                title: 'Construction Cleaning',
                image: ''
            },
            {
                title: 'Equipment Cleaning',
                image: ''
            }
        ],

        workSteps: [
            {
                title: 'Connect',
                description:
                    'Connect the water supply and attach the high-pressure hose securely.'
            },
            {
                title: 'Prepare',
                description:
                    'Attach the spray gun and select the suitable nozzle for the cleaning job.'
            },
            {
                title: 'Start',
                description:
                    'Turn on the INGCO pressure washer and begin spraying from a suitable distance.'
            },
            {
                title: 'Clean',
                description:
                    'Move the spray across the surface to remove dirt, mud and grime effectively.'
            }
        ],

        features: [
            {
                title: 'High pressure water output',
                description:
                    'Delivers strong water pressure to help remove dirt, mud and grime faster.'
            },
            {
                title: 'Powerful cleaning performance',
                description:
                    'Helps you handle tough cleaning jobs with less effort and better results.'
            },
            {
                title: 'Suitable for vehicles and equipment',
                description:
                    'Useful for cleaning cars, machines, equipment and other hard surfaces.'
            },
            {
                title: 'Easy to operate',
                description:
                    'Simple controls make it easy to set up and start cleaning.'
            },
            {
                title: 'Portable design',
                description:
                    'Easy to move around your workspace or take to different cleaning locations.'
            },
            {
                title: 'Ideal for home and professional use',
                description:
                    'Suitable for everyday cleaning around the home as well as demanding work environments.'
            }
        ],

        video: '',

        orderTitle:
            'HOW TO PLACE YOUR ORDER',

        orderDescription:
            'Please fill the form below with your details and our delivery personnel will contact you with your package.',

        orderWarning:
            'PLEASE DO NOT FILL THE FORM IF YOU ARE NOT READY TO RECEIVE AND PAY FOR YOUR PACKAGE.',

        helpTitle:
            'NEED SOME HELP?',

        helpText:
            'Call or WhatsApp our customer care line.',

        deliveryInfo:
            'Nationwide delivery available across Nigeria.',

        sections: [
            {
                type: 'text',
                title: 'Clean Faster With Powerful Pressure',
                text:
                    'Get tough cleaning jobs done faster with high-pressure water power from INGCO.'
            },

            {
                type: 'applications',
                title: 'Perfect For Different Cleaning Jobs',
                items: [
                    'Car washing',
                    'House cleaning',
                    'Floor cleaning',
                    'Wall cleaning',
                    'Construction cleaning',
                    'Equipment cleaning'
                ]
            },

            {
                type: 'features',
                title: 'Why Choose This INGCO Pressure Washer',
                items: [
                    'High pressure water output',
                    'Powerful cleaning performance',
                    'Suitable for vehicles and equipment',
                    'Easy to operate',
                    'Portable design',
                    'Ideal for home and professional use'
                ]
            },

            {
                type: 'video',
                title: 'See It In Action',
                video: ''
            },

            {
                type: 'gallery',
                title: 'Built For Tough Cleaning Jobs',
                images: [
                    'assets/img/ad-products/pressure-washer/image-4.jpg',
                    'assets/img/ad-products/pressure-washer/image-5.jpg'
                ]
            }
        ]
    },




    // drywall sander
    {
        slug: 'drywall-sander',
        name: 'TOTAL TWS10501 1050W Drywall Sander',

        headline: 'Smooth Walls. Professional Results.',

        subheadline:
            'Get smoother and more consistent sanding results on drywall, ceilings and wall surfaces with the powerful TOTAL TWS10501 Drywall Sander.',

        introLabel: 'POWERFUL SANDING PERFORMANCE',

        introTitle:
            'Get A Smoother Finish With Less Effort',

        introParagraphs: [
            'The TOTAL TWS10501 1050W Drywall Sander is designed to make sanding drywall, ceilings and wall surfaces faster and easier.',

            'With a powerful motor, 0–90° rotating head, 360° LED illumination and dust extraction system, it helps you achieve a cleaner and more professional finish.'
        ],

        introPoints: [
            '1050W powerful motor',
            '0–90° rotating head',
            '360° LED illumination'
        ],

        image:
            'assets/img/ad-products/drywall-sander/main.jpg',

        heroImages: [
            {
                image: 'assets/img/ad-products/drywall-sander/main.jpg',
                label: 'TOTAL TWS10501 Drywall Sander'
            },
            {
                image: 'assets/img/ad-products/drywall-sander/image-1.jpg',
                label: 'TOTAL Drywall Sander'
            },
            {
                image: 'assets/img/ad-products/drywall-sander/image-2.jpg',
                label: 'TOTAL Drywall Sander'
            }
        ],

        introImage:
            'assets/img/ad-products/drywall-sander/main.jpg',

        images: [
            'assets/img/ad-products/drywall-sander/image-1.jpg',
            'assets/img/ad-products/drywall-sander/image-2.jpg',
            'assets/img/ad-products/drywall-sander/image-3.jpg'
        ],

        oldPrice: 250000,
        price: 220000,

        options: [],

        promoText: 'LIMITED TIME OFFER',

        deliveryText:
            'Free nationwide delivery across Nigeria.',

        urgencyText:
            'Limited stock available at this promotional price.',

        boxContents: [
            'TOTAL TWS10501 Drywall Sander',
            'Sanding Discs',
            'Dust Collection System',
            'Dust Bag',
            'Carrying Bag'
        ],

        usageImages: [
            'assets/img/ad-products/drywall-sander/image-4.jpg',
            'assets/img/ad-products/drywall-sander/image-5.jpg'
        ],

        applications: [
            {
                title: 'Drywall Sanding',
                image: ''
            },
            {
                title: 'Ceiling Sanding',
                image: ''
            },
            {
                title: 'Wall Surface Preparation',
                image: ''
            },
            {
                title: 'Renovation Projects',
                image: ''
            },
            {
                title: 'Construction Projects',
                image: ''
            },
            {
                title: 'Professional Finishing Work',
                image: ''
            }
        ],

        workSteps: [
            {
                title: 'Prepare',
                description: 'Prepare the drywall or wall surface and fit the suitable sanding disc for the job.'
            },
            {
                title: 'Connect',
                description: 'Connect the dust extraction system to help control sanding dust during operation.'
            },
            {
                title: 'Adjust',
                description: 'Position the rotating head to suit the surface and sanding angle you need.'
            },
            {
                title: 'Sand',
                description: 'Move the sander across the surface evenly to achieve a smoother and more consistent finish.'
            }
        ],

        features: [
            {
                title: '1050W powerful motor',
                description: 'Provides strong sanding performance for drywall, ceilings and wall surfaces.'
            },
            {
                title: '0–90° rotation head',
                description: 'Allows the sanding head to adjust through different angles for more flexible sanding.'
            },
            {
                title: '360° LED illumination',
                description: 'Provides additional illumination around the sanding area to help you see the surface clearly.'
            },
            {
                title: 'Dust extraction system',
                description: 'Helps collect sanding dust for a cleaner and more controlled working environment.'
            },
            {
                title: '225mm sanding discs',
                description: 'Uses large 225mm sanding discs for efficient coverage across wall and ceiling surfaces.'
            },
            {
                title: '6-piece sanding disc set',
                description: 'Includes P60, P80, P120, P150, P180 and P240 sanding discs for different finishing requirements.'
            }
        ],

        video: '',

        orderTitle:
            'HOW TO PLACE YOUR ORDER',

        orderDescription:
            'Please fill the form below with your details and our delivery personnel will contact you with your package.',

        orderWarning:
            'PLEASE DO NOT FILL THE FORM IF YOU ARE NOT READY TO RECEIVE AND PAY FOR YOUR PACKAGE.',

        helpTitle:
            'NEED SOME HELP?',

        helpText:
            'Call or WhatsApp our customer care line.',

        deliveryInfo:
            'Free nationwide delivery across Nigeria.',

        sections: [
            {
                type: 'text',
                title: 'Smooth Walls. Professional Results.',
                text:
                    'Get smoother and more consistent sanding results on drywall, ceilings and wall surfaces.'
            },

            {
                type: 'applications',
                title: 'Perfect For Different Sanding Jobs',
                items: [
                    'Drywall sanding',
                    'Ceiling sanding',
                    'Wall surface preparation',
                    'Renovation projects',
                    'Construction projects',
                    'Professional finishing work'
                ]
            },

            {
                type: 'features',
                title: 'Why Choose This Drywall Sander',
                items: [
                    '1050W powerful motor',
                    '0–90° rotation head',
                    '360° LED illumination',
                    'Dust extraction system',
                    '225mm sanding discs',
                    '6-piece sanding disc set'
                ]
            },

            {
                type: 'video',
                title: 'See It In Action',
                video: ''
            },

            {
                type: 'gallery',
                title: 'Built For Smooth Finishing',
                images: [
                    'assets/img/ad-products/drywall-sander/image-4.jpg',
                    'assets/img/ad-products/drywall-sander/image-5.jpg'
                ]
            }
        ]
    },




    // measuring scale

    {
        slug: 'measuring-scale',

        name: 'Digital Measuring Scale',

        headline: 'Measure Accurately. Work Faster.',

        subheadline:
            'Get fast and accurate measurements with a reliable measuring scale designed for everyday commercial and industrial use.',

        introLabel: 'ACCURATE MEASUREMENT',

        introTitle: 'Make Every Measurement Count',

        introParagraphs: [
            'Get accurate measurements quickly and easily with this reliable digital measuring scale.',
            'Ideal for businesses, shops, warehouses and other environments where accurate weighing is important.'
        ],

        introPoints: [
            'Accurate digital measurement',
            'Easy-to-read display',
            'Suitable for commercial and industrial use'
        ],

        image: 'https://res.cloudinary.com/taus5tit/image/upload/v1791413493/platform_scale-2_aalz0r.jpg',

        introImage:
            'https://res.cloudinary.com/taus5tit/image/upload/v1791413493/platform_scale-2_aalz0r.jpg',

        heroImages: [
            {
                image: 'https://res.cloudinary.com/taus5tit/image/upload/v1791413493/platform_scale-2_aalz0r.jpg',
                label: 'Digital Measuring Scale'
            },
            {
                image: 'https://res.cloudinary.com/taus5tit/image/upload/v1791413489/platform_scale-4_dbrt0b.jpg',
                label: 'Measuring Scale'
            }
        ],

        images: [
            'https://res.cloudinary.com/taus5tit/image/upload/v1791413497/platform_scale_oihuih.jpg',
            'assets/img/ad-products/measuring-scale/image-2.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1791413491/platform_scale-3_n3ocob.jpg'
        ],

        oldPrice: 85000,

        price: 65000,

        options: [
            {
                option: '1 Unit',
                price: 65000
            }
        ],

        promoText: 'LIMITED TIME OFFER',

        deliveryText:
            'Nationwide delivery available across Nigeria.',

        urgencyText:
            'Limited stock available at this promotional price.',

        boxContents: [
            'Digital Measuring Scale',
            'Power Adapter',
            'User Manual'
        ],

        usageImages: [
            'assets/img/ad-products/measuring-scale/image-4.jpg',
            'assets/img/ad-products/measuring-scale/image-5.jpg'
        ],

        applications: [
            {
                title: 'Shops',
                image: ''
            },
            {
                title: 'Warehouses',
                image: ''
            },
            {
                title: 'Markets',
                image: ''
            },
            {
                title: 'Businesses',
                image: ''
            },
            {
                title: 'Commercial Use',
                image: ''
            },
            {
                title: 'Industrial Use',
                image: ''
            }
        ],

        workSteps: [
            {
                title: 'Place',
                description:
                    'Place the item you want to measure properly on the weighing platform.'
            },
            {
                title: 'Power On',
                description:
                    'Turn on the scale and allow the display to become ready for measurement.'
            },
            {
                title: 'Measure',
                description:
                    'Allow the scale to register the weight and display the measurement clearly.'
            },
            {
                title: 'Read',
                description:
                    'Read the displayed measurement and record the result for your work.'
            }
        ],

        features: [
            {
                title: 'Accurate measurement',
                description:
                    'Designed to provide reliable weight measurements for everyday use.'
            },
            {
                title: 'Digital display',
                description:
                    'Clear digital display makes it easy to read the measured weight.'
            },
            {
                title: 'Easy to operate',
                description:
                    'Simple controls make the scale convenient for regular use.'
            },
            {
                title: 'Strong weighing platform',
                description:
                    'Designed for practical weighing applications in commercial environments.'
            },
            {
                title: 'Multiple applications',
                description:
                    'Suitable for shops, warehouses, markets and other weighing applications.'
            },
            {
                title: 'Practical design',
                description:
                    'Convenient design makes it easy to use in different working environments.'
            }
        ],

        video: '',

        orderTitle:
            'Order Your Digital Measuring Scale Today',

        orderDescription:
            'Get yours now at the discounted price of ₦65,000 while the promotion lasts.',

        orderWarning:
            'Limited promotional stock available.',

        helpTitle:
            'Need Help With Your Order?',

        helpText:
            'Contact Astonic Mart on WhatsApp and our team will assist you with your order.',

        deliveryInfo:
            'Nationwide delivery available across Nigeria.',

        relatedProducts: [
            {
                name: 'Manual Meat / Frozen Food Cutter – 50cm',

                image: 'https://res.cloudinary.com/taus5tit/image/upload/v1791324946/manual_meat_cutter-1_cystsr.jpg',

                images: [
                    'https://res.cloudinary.com/taus5tit/image/upload/v1791324946/manual_meat_cutter-4_kour5c.jpg',
                    'https://res.cloudinary.com/taus5tit/image/upload/v1789912653/50cm_Manual_Frozen_Meat_Cutter-3_h9nvvq.jpg',
                    'https://res.cloudinary.com/taus5tit/image/upload/v1791324946/manual_meat_cutter-5_nu1qc5.jpg'
                ],

                video: 'https://youtube.com/shorts/FqBFIalkg-U?si=YXXepqsomH6TZ_Ax',

                description:
                    'A practical 50cm manual cutter designed for cutting meat and frozen food into clean, consistent portions with less effort.',

                highlights: [
                    'Ideal for meat shops',
                    'Suitable for frozen food businesses',
                    'Useful for restaurants and commercial kitchens',
                    'Designed for practical food processing'
                ],

                oldPrice: 120000,

                price: 95000,

                options: [
                    {
                        option: '1 Unit – 50cm',
                        price: 95000
                    }
                ]
            }
        ],
        sections: []
    },


    //   core drill


    {
        slug: 'eurotek-core-drill-combo',
        name: 'EUROTEK RTA5-230 Diamond Core Drilling Machine Combo',

        headline: 'Powerful Diamond Core Drilling. Complete Package. One Price.',

        subheadline:
            'Get the EUROTEK RTA5-230 Diamond Core Drilling Machine with a 50m extension cable reel, heavy-duty pipe wrench and 3-inch diamond core drilling bit — all in one complete package.',

        introLabel: 'COMPLETE DIAMOND CORE DRILLING PACKAGE',

        introTitle: 'Everything You Need For Your Core Drilling Jobs',

        introParagraphs: [
            'The EUROTEK RTA5-230 Diamond Core Drilling Machine is designed for demanding core drilling applications. It comes with a dedicated drilling stand to support positioning during drilling operations.',

            'This package includes three additional accessories: a 50-metre extension cable reel, a heavy-duty pipe wrench and a 3-inch diamond core drilling bit. Get all four items together for ₦550,000.'
        ],

        introPoints: [
            '3600W motor',
            'Maximum drilling diameter: 230mm',
            'Operating speed: 700 RPM',
            '3-inch diamond core bit included'
        ],

        image: 'https://res.cloudinary.com/taus5tit/image/upload/v1797145378/core_drill_machine_combo_llegn1.jpg',

        introImage: 'https://res.cloudinary.com/taus5tit/image/upload/v1797145378/core_drill_machine_combo_llegn1.jpg',

        heroImages: [
            {
                image: 'https://res.cloudinary.com/taus5tit/image/upload/v1797145380/core_drill_machine_combo_2_w9kmtv.jpg',
                label: 'EUROTEK RTA5-230 Core Drilling Machine'
            }
        ],
        images: [
            'https://res.cloudinary.com/taus5tit/image/upload/v1797199422/core_drill_machine_f8r35i.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1797199635/core_drill_machine_3_ceqfah.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1797199630/core_drill_machine_4_yooj9n.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1797199625/core_drill_machine_5_axkjw5.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1797199620/core_drill_machine_6_rcjmyl.jpg',
            'https://res.cloudinary.com/taus5tit/image/upload/v1797164193/core_drill_machine_z20ss4.png'
        ],

        price: 550000,

        options: [
            {
                option: 'Complete Core Drill Combo – 4 Items',
                price: 550000
            }
        ],

        promoText: 'COMPLETE 4-ITEM COMBO PACKAGE',

        deliveryText: 'Nationwide delivery available across Nigeria.',

        urgencyText: 'Get all four items together for ₦550,000.',

        boxContents: [
            'EUROTEK RTA5-230 Diamond Core Drilling Machine',
            'Drilling stand',
            '2.5mm² × 50m Extension Cable Reel',
            'Heavy-duty Pipe Wrench',
            '3-inch Diamond Core Drilling Bit'
        ],

        usageImages: [],

        applications: [
            { title: 'Concrete Core Drilling', image: '' },
            { title: 'Construction Projects', image: '' },
            { title: 'Building Installation Work', image: '' },
            { title: 'Professional Drilling Applications', image: '' }
        ],

        workSteps: [
            {
                title: 'Position',
                description: 'Position and secure the drilling stand appropriately before starting.'
            },
            {
                title: 'Prepare',
                description: 'Fit the appropriate diamond core bit and prepare the machine and accessories.'
            },
            {
                title: 'Drill',
                description: 'Operate the machine using the correct drilling procedure.'
            },
            {
                title: 'Complete',
                description: 'Complete the drilling operation and inspect the finished hole.'
            }
        ],

        features: [
            {
                title: '3600W Motor',
                description: 'Powerful 3600W motor for demanding diamond core drilling applications.'
            },
            {
                title: '230mm Maximum Drilling Diameter',
                description: 'Supports drilling diameters up to 230mm.'
            },
            {
                title: '700 RPM Operating Speed',
                description: 'Operating speed of 700 revolutions per minute.'
            },
            {
                title: 'Drilling Stand',
                description: 'Dedicated stand supplied with the machine for positioning and support.'
            },
            {
                title: '50m Extension Cable Reel',
                description: 'A 2.5mm², 50-metre extension cable reel is included.'
            },
            {
                title: 'Heavy-Duty Pipe Wrench',
                description: 'An additional pipe wrench for gripping and tightening pipe fittings.'
            },
            {
                title: '3-inch Diamond Core Bit',
                description: 'A 3-inch diamond core drilling bit is included in the package.'
            }
        ],

        video: 'https://youtube.com/shorts/pooK2ddZu80?si=Hl8ABX49izcQ1IuX',

        orderTitle: 'HOW TO PLACE YOUR ORDER',

        orderDescription:
            'Fill in your details below to order the complete EUROTEK Core Drill Combo Package containing all four items.',

        orderWarning:
            'PLEASE PLACE YOUR ORDER ONLY WHEN YOU ARE READY TO RECEIVE AND PAY FOR YOUR PACKAGE.',

        helpTitle: 'NEED SOME HELP?',

        helpText: 'Call or WhatsApp our customer care line.',

        deliveryInfo: 'Nationwide delivery available across Nigeria.',

        sections: [
            {
                type: 'text',
                title: 'Powerful Core Drilling Performance',
                text: 'Get the EUROTEK RTA5-230 drilling machine and three additional accessories in one complete package.'
            },
            {
                type: 'features',
                title: 'What Comes With The Combo?',
                items: [
                    'EUROTEK RTA5-230 Diamond Core Drilling Machine',
                    'Drilling stand',
                    '2.5mm² × 50m extension cable reel',
                    'Heavy-duty pipe wrench',
                    '3-inch diamond core drilling bit'
                ]
            },
            {
                type: 'gallery',
                title: 'Explore The Included Accessories',
                images: [
                    'assets/img/ad-products/core-drill-combo/extension-cable-reel.jpg',
                    'assets/img/ad-products/core-drill-combo/pipe-wrench.jpg',
                    'assets/img/ad-products/core-drill-combo/diamond-core-bit.jpg'
                ]
            },
            {
                type: 'video',
                title: 'See It In Action',
                video: ''
            },
            {
                type: 'gallery',
                title: 'Get The Complete 4-Item Combo',
                images: [
                    'assets/img/ad-products/core-drill-combo/complete-combo.jpg'
                ]
            }
        ]
    },


];