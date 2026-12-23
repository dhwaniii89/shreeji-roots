/* ==== Shreeji Roots catalogue ====
   Edit products here and every page updates.
   soon:true   shows "Coming Soon"
   sizes:[..]  shows confirmed pack sizes
   text:'..'   replaces the standard description once the business confirms one
   Pictures:   img/<id>.webp (colour) and img/<id>-ink.webp (pencil)            */
window.CATS=[
 {id:'fert',slug:'organic-fertilizers',name:'Organic Fertilizers',c:'#e4d2ae',pic:'vermicompost',intro:'Compost, khali, wood ash and liquid fertilizer.'},
 {id:'media',slug:'growing-media',name:'Growing Media',c:'#cfd6b2',pic:'pottingmix',intro:'Cocopeat, potting mix, perlite, rice husk and more.'},
 {id:'garden',slug:'garden-supplies',name:'Garden Supplies',c:'#e2b696',pic:'growbags',intro:'Tools, grow bags and pots. Tell us the type and size you need.'},
 {id:'worm',slug:'composting-worms',name:'Composting Worms',c:'#b9c49a',pic:'worms',intro:'Earthworms for your vermicomposting beds.'}];
window.PRODUCTS=[
 {id:'vermicompost',name:'Vermicompost',cat:'fert'},
 {id:'neemcompost',name:'Neem compost',cat:'fert'},
 {id:'orgomix',name:'Orgomix fertilizer',cat:'fert'},
 {id:'blackgold',name:'Blackgold',cat:'fert',kind:'Organic liquid fertilizer'},
 {id:'vermiwash',name:'Vermiwash',cat:'fert'},
 {id:'neemkhali',name:'Neem khali',cat:'fert'},
 {id:'sarsokhali',name:'Sarso khali',cat:'fert'},
 {id:'castorkhali',name:'Castor khali',cat:'fert'},
 {id:'woodash',name:'Wood ash',cat:'fert'},
 {id:'cocopeat',name:'Cocopeat',cat:'media'},
 {id:'cocoblock',name:'Cocopeat block',cat:'media',sizes:['1kg','5kg']},
 {id:'pottingmix',name:'Organic Potting mix',cat:'media'},
 {id:'pottingsoil',name:'Organic Potting soil',cat:'media'},
 {id:'perlite',name:'Perlite',cat:'media'},
 {id:'vermiculite',name:'Vermiculite',cat:'media'},
 {id:'ricehusk',name:'Rice husk',cat:'media'},
 {id:'gravel',name:'Gravel',cat:'media'},
 {id:'sand',name:'Screened sand',cat:'media'},
 {id:'cinder',name:'Cinder',cat:'media',soon:true},
 {id:'leca',name:'Leca clay balls',cat:'media',soon:true},
 {id:'tools',name:'Garden tools',cat:'garden'},
 {id:'growbags',name:'Grow bags',cat:'garden'},
 {id:'pots',name:'Pots',cat:'garden'},
 {id:'worms',name:'Earthworms',cat:'worm',kind:'Composting worms'}];
/* Featured on the home page: the business picks these */
window.FEATURED=['perlite','vermicompost','cocoblock','pottingmix','blackgold','growbags','neemkhali','worms','leca'];
window.PHONE='7778088115'; window.COUNTRY='91';
/* Your website address, used to put the product photo and page link into WhatsApp enquiries,
   e.g. 'https://shreejiroots.netlify.app/'. Leave empty to use the address the site is opened from. */
window.SITE_URL='';
