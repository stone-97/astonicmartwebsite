import { Component,OnInit } from '@angular/core';
import emailjs from '@emailjs/browser';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
  AD_PRODUCTS,
  AdProduct,
  AdProductOption,
  RelatedProduct,
} from '../../facebook-ad-products';

/* =========================================
   AD PAGE DATA STRUCTURES
   ========================================= */

interface AdSection {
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


interface AdApplication {
  title: string;
  image: string;
}





/* =========================================
   COMPONENT
   ========================================= */

@Component({
  selector: 'app-facebook-ad-landing',
  templateUrl: './facebook-ad-landing.component.html',
  styleUrl: './facebook-ad-landing.component.css'
})
export class FacebookAdLandingComponent implements OnInit {

  selectedOptions: AdProductOption[] = [];

  selectedRelatedProducts: RelatedProduct[] = [];
  selectedRelatedImages: { [key: string]: string } = {};
  
  product: AdProduct = AD_PRODUCTS[1];

  ngOnInit(): void {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('product');

    if (slug) {
      const matchedProduct = AD_PRODUCTS.find(
        item => item.slug === slug
      );

      if (matchedProduct) {
        this.product = matchedProduct;
      }
    }
  }


  constructor(private sanitizer: DomSanitizer) { }

  getVideoUrl(): SafeResourceUrl {
    const video = this.product.video;

    let videoUrl = video;

    if (video.includes('/shorts/')) {
      const videoId = video.split('/shorts/')[1].split('?')[0];
      videoUrl = `https://www.youtube.com/embed/${videoId}`;
    }

    return this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
  }


  getRelatedVideoUrl(video: string): SafeResourceUrl {
    let videoUrl = video;

    if (video.includes('/shorts/')) {
      const videoId = video.split('/shorts/')[1].split('?')[0];
      videoUrl = `https://www.youtube.com/embed/${videoId}`;
    }

    return this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
  }
  

  /* =========================================
     CURRENT PRODUCT
     ========================================= */



  /* =========================================
     SCROLL TO ORDER FORM
     ========================================= */

  scrollToOrderForm(): void {

    const form =
      document.getElementById('order-form');

    if (form) {

      form.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }

  }


  /* =========================================
     ORDER NOW
     ========================================= */

  orderNow(): void {

    console.log('Order Now clicked');

  }


  /* =========================================
     WHATSAPP
     ========================================= */

  orderViaWhatsApp(): void {
    const whatsappNumber = '2349074375786';

    const message =
      `Hello Astonic Mart, I am interested in the ${this.product.name}.`;

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
  }
  toggleOption(option: AdProductOption): void {

    const index = this.selectedOptions.indexOf(option);

    if (index === -1) {
      this.selectedOptions.push(option);
    } else {
      this.selectedOptions.splice(index, 1);
    }

  }


  submitOrder(event: Event): void {

    event.preventDefault();

    const form = event.target as HTMLFormElement;

    // Check required fields
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Check main product option
    if (
      this.product.options.length > 0 &&
      this.selectedOptions.length === 0
    ) {
      alert('Please select at least one option.');
      return;
    }

    const formData = new FormData(form);

    const name =
      formData.get('name')?.toString().trim() || '';

    const phone =
      formData.get('phone')?.toString().trim() || '';

    const whatsapp =
      formData.get('whatsapp')?.toString().trim() || '';

    const address =
      formData.get('address')?.toString().trim() || '';

    const state =
      formData.get('state')?.toString().trim() || '';

    const email =
      formData.get('email')?.toString().trim() || '';

    const city =
      formData.get('city')?.toString().trim() || '';


    // --------------------------------
    // MAIN PRODUCT OPTIONS
    // --------------------------------

    const selectedOptionText = this.selectedOptions
      .map(
        option =>
          `${option.option} — ₦${option.price.toLocaleString()}`
      )
      .join('\n');


    // --------------------------------
    // RELATED PRODUCTS
    // --------------------------------

    const relatedProductDetails = this.selectedRelatedProducts
      .map(product => {

        const optionText = product.options?.length
          ? product.options
            .map(
              option =>
                `${option.option} — ₦${option.price.toLocaleString()}`
            )
            .join('\n')
          : `₦${product.price.toLocaleString()}`;

        return `${product.name}\n${optionText}`;

      })
      .join('\n\n');


    // --------------------------------
    // ORDER DETAILS
    // --------------------------------

    const orderDetails = `
Product: ${this.product.name}

Selected Option(s):
${selectedOptionText}

${relatedProductDetails
        ? `Additional Product(s):
${relatedProductDetails}
`
        : ''
      }
Customer Name: ${name}
Phone: ${phone}
WhatsApp: ${whatsapp}
Delivery Address: ${address}
State: ${state}
City: ${city}
Email: ${email || 'Not provided'}
`.trim();


    // --------------------------------
    // RELATED PRODUCTS TOTAL
    // --------------------------------

    const relatedProductsTotal =
      this.selectedRelatedProducts.reduce(
        (total, product) => {

          if (product.options?.length) {
            return total + product.options[0].price;
          }

          return total + product.price;

        },
        0
      );


    // --------------------------------
    // MAIN PRODUCT TOTAL
    // --------------------------------

    const mainProductTotal =
      this.selectedOptions.reduce(
        (total, option) => total + option.price,
        0
      );


    // --------------------------------
    // COMPLETE ORDER TOTAL
    // --------------------------------

    const orderTotal =
      mainProductTotal + relatedProductsTotal;


    // --------------------------------
    // EMAILJS PARAMETERS
    // --------------------------------

    const emailParams = {

      order_id:
        'AST-' + Math.floor(Math.random() * 100000),

      name: name,

      phone: phone,

      email: email || 'Not provided',

      to_email: email,

      address:
        `${address}, ${city}, ${state}, Nigeria`,

      items: orderDetails,

      total:
        `₦${orderTotal.toLocaleString()}`,

      status:
        'New Order',

      admin_payment_info:
        'New order received from Astonic Mart landing page.',

      customer_payment_info:
        'Your order has been received successfully.'

    };


    // --------------------------------
    // SEND ORDER TO ASTONIC MART
    // --------------------------------

    emailjs.send(
      'service_rxui4gr',
      'template_kuh2whe',
      emailParams,
      {
        publicKey: 'F4cX3cLntLb5WG5ox'
      }
    )
      .then(() => {

        console.log(
          'Order email sent successfully.'
        );


        // --------------------------------
        // SEND CUSTOMER CONFIRMATION EMAIL
        // --------------------------------

        if (email) {

          emailjs.send(
            'service_rxui4gr',
            'template_3ls7gg4',
            emailParams,
            {
              publicKey: 'F4cX3cLntLb5WG5ox'
            }
          )
            .then(() => {

              console.log(
                'Customer confirmation email sent successfully.'
              );

            })
            .catch((error) => {

              console.error(
                'Customer confirmation email error:',
                error
              );

            });

        }

      })
      .catch((error) => {

        console.error(
          'EmailJS error:',
          error
        );

      });


    // --------------------------------
    // WHATSAPP MESSAGE
    // --------------------------------

    const whatsappMessage = `
🛒 NEW ORDER - ASTONIC MART

Product:
${this.product.name}

Selected Option(s):
${selectedOptionText}

${relatedProductDetails
        ? `Additional Product(s):
${relatedProductDetails}
`
        : ''
      }
Customer Name:
${name}

Phone:
${phone}

WhatsApp:
${whatsapp}

Delivery Address:
${address}

State:
${state}

City:
${city}

Email:
${email || 'Not provided'}

Total:
₦${orderTotal.toLocaleString()}
`.trim();


    // --------------------------------
    // ASTONIC MART WHATSAPP NUMBER
    // --------------------------------

    const whatsappNumber =
      '2349074375786';


    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;


    window.open(
      whatsappUrl,
      '_blank'
    );

  }


  // --------------------------------
  // ADD / REMOVE RELATED PRODUCT
  // --------------------------------

  selectRelatedImage(
    product: RelatedProduct,
    image: string
  ): void {
    this.selectedRelatedImages[product.name] = image;
  }

  getRelatedMainImage(
    product: RelatedProduct
  ): string {
    return this.selectedRelatedImages[product.name] || product.image;
  }

  toggleRelatedProduct(
    product: RelatedProduct
  ): void {

    const index =
      this.selectedRelatedProducts.indexOf(product);

    if (index > -1) {

      this.selectedRelatedProducts.splice(
        index,
        1
      );

    } else {

      this.selectedRelatedProducts.push(
        product
      );

    }

  }
  
}