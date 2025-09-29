/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        SoftPrimary:'#84D187',
        Primary:'#00B207',
        HardPrimary:'#2C742F',
        Warning:'#FF8A00',
        Danger:'#EA4B48',
        White:'#ffff',
        Gray9:'Gray-900',
        Gray8:'Gray-800',
        Gray7:'Gray-700',
        Gray6:'Gray-600',
        Gray5:'Gray-500',
        Gray4:'Gray-400',
        Gray3:'Gray-300',
        Gray2:'Gray-200',
        Gray1:'Gray-100',
        Gray:'Gray-50',
        GreenGray9:'Gray-900',
        GreenGray8:'Gray-800',
        GreenGray7:'Gray-700',
        GreenGray6:'Gray-600',
        GreenGray5:'Gray-500',
        GreenGray4:'Gray-400',
        GreenGray3:'Gray-300',
        GreenGray2:'Gray-200',
        GreenGray1:'Gray-100',
        GreenGray:'Gray-50',
      },
      fontFamily:{
        poppins:['Poppins'],
        display:["Display 01"],
        Display01:["Display 01"]
      },
      fontWeight:{
        poppins300: '300',
        poppins400: '400',
        poppins500: '500',
        poppins600: '600',
        poppins700: '700',
        display:'400',
        Heading01:'400',
        Heading02:'400',
        Heading03:'400',
        Heading04:'400',
        Heading05:'400',
      },
      backgroundImage:{
        banner: "url('../src/assets/breadcrumb.jpg')",
        BG: "url('../src/assets/images/FarmerBg.png')",
      }
    },
  },
  plugins: [],
}

