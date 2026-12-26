/* All 18 bars in the shop's "Bar Selection". Names, notes, roast, ingredients and labels are copied from each product page on darkins.in, 27 December 2026.
   d: which piece of the big bar it snaps from; f: what is in it; foil: my own colour, not the brand's packaging */
export const DARK=[['Mylk','#9a6440'],['55%','#744023'],['63%','#5c301a'],['65%','#4d2615'],['70%','#3f1d11'],['80%','#30150d'],['95%','#200e0a']]
export const IN={plain:'Nothing added',almond:'Almond',blueberry:'Blueberry',orange:'Orange',coffee:'Coffee',cranberry:'Cranberry & chilli',paan:'Paan',mint:'Peppermint',crisp:'Rice crispies',pineapple:'Pineapple & paprika',nuts:'Fruit & nuts'}
const V=['Natural','Vegan','Gluten-free'],N=['No palm oil','Vegan','Gluten-free'],M='Naturally Farmed Cacao, Organic Unrefined Cane Sugar, Cacao Butter',Y=M+', Cashew, Natural coconut milk powder'
const L='Sunflower lecithin (emulsifier)',C='Cacao, Unrefined Cane Sugar, Cacao Butter',B='Cacao beans, Unrefined cane sugar'
const b=(slug,d,f,name,o)=>({slug,d,f,name,href:'https://darkins.in/products/'+slug,labels:V,...o})
export const BARS=[
 b('mylk-chocolate-classic',0,'plain','Mylk Chocolate Classic',{made:`${Y}, ${L}`,foil:'#e9b44c'}),
 b('mylk-chocolate-with-rice-crispies',0,'crisp','Mylk Chocolate with Rice Crispies',{made:`${Y}, ${L}, Rice crispies`,foil:'#ff9d2e'}),
 b('mylk-chocolate-with-pineapple-paprika',0,'pineapple','Mylk Chocolate with Pineapple & Paprika',{made:`${Y}, Paprika, Sea salt, ${L}, Freeze-dried pineapple, Pineapple extract`,foil:'#ffc400'}),
 b('mylk-chocolate-with-fruit-nuts',0,'nuts','Mylk Chocolate with Fruit & Nuts',{made:`${Y}, Cashew nut, ${L}, Almonds, Raisins`,foil:'#c65a9a'}),
 b('55-single-origin-dark-chocolate-tamil-nadu',1,'plain','55% Single Origin Dark Chocolate- Tamil Nadu',{notes:'Citrus, Lemongrass, Pine, Nutmeg',from:'Pollachi',roast:'Medium roast',made:C,foil:'#a9c23f'}),
 b('63-artisanal-dark-chocolate-with-orange',2,'orange','63% Artisanal Dark Chocolate with Orange',{roast:'Medium roast',made:`${M}, Orange Peel, Lemon Powder, Natural Orange Extract`,foil:'#ff7a1a'}),
 b('63-artisanal-dark-chocolate-with-paan',2,'paan','63% Artisanal Dark Chocolate with Paan',{roast:'Medium roast',made:`${M}, Cherry, Paan Leaves, Fennel, Cardamon, Natural Rose Extract`,foil:'#1f9d57'}),
 b('63-artisanal-dark-chocolate-with-peppermint',2,'mint','63% Artisanal Dark Chocolate with Peppermint',{roast:'Medium roast',made:`${M}, Natural Peppermint Extract`,foil:'#5fd0b4'}),
 b('65-dark-chocolate-with-coffee',3,'coffee','65% Dark Chocolate with Coffee',{roast:'Medium roast',made:`${B}, Cacao butter, Coorg coffee`,foil:'#c98a54'}),
 b('70-single-origin-dark-chocolate-andhra-pradesh',4,'plain','70% Single Origin Dark Chocolate- Andhra Pradesh',{notes:'Grape, Plum, Wood & Licorice',from:'Eluru',roast:'Mild to medium roast',made:C,foil:'#8d5ac9'}),
 b('70-dark-chocolate-with-almonds',4,'almond','70% Dark Chocolate with Almonds',{roast:'Medium roast',made:`${B}, Almonds, Cacao butter`,foil:'#ff8f8a'}),
 b('70-dark-chocolate-with-blueberries',4,'blueberry','70% Dark Chocolate with Blueberries',{roast:'Medium roast',made:`${B}, Dehydrated blueberry, Cacao butter, Blueberry Extract`,foil:'#3f74e8'}),
 b('70-dark-chocolate-with-cranberry-and-chilli',4,'cranberry','70% Dark Chocolate with Cranberry & Chilli',{roast:'Medium roast',made:`${B}, Cranberry, Cacao butter, Himalyan Pink Salt, Bhut Jholokia chilli`,foil:'#f0283c'}),
 b('70-dark-chocolate-noir-sugarfree',4,'plain','70% Dark Chocolate Noir (Sugarfree)',{sf:1,labels:N,roast:'Medium roast',made:`Naturally Farmed Cacao, Maltitol, Cacao Butter, Cacao Powder, ${L}`,foil:'#aab4bd'}),
 b('70-dark-chocolate-almond-crunch-sugarfree',4,'almond','70% Dark Chocolate Almond Crunch (Sugarfree)',{sf:1,labels:N,roast:'Medium roast',made:`Naturally Farmed Cacao, Maltitol, Roasted Almond, Cacao Butter, Cacao Powder, ${L}`,foil:'#f2b0a0'}),
 b('70-dark-chocolate-oranje',4,'orange','70% Dark Chocolate Oranjé (Sugarfree)',{sf:1,labels:N,roast:'Medium roast',made:`Naturally Farmed Cacao, Cacao Butter, Maltitol, Orange Peel, Lemon Powder, Natural Orange Extract, ${L}`,foil:'#ffa04d'}),
 b('80-single-origin-dark-chocolate-karnataka',5,'plain','80% Single Origin Dark Chocolate- Karnataka',{notes:'Banana, Vanilla, Bread & Sage',from:'Puttur',roast:'Mild to medium roast',made:C,foil:'#e3c23a'}),
 b('95-single-origin-dark-chocolate-andhra-pradesh-copy',6,'plain','95% Single Origin Dark Chocolate- Andhra Pradesh',{notes:'Almond, Smoke, Wood & Grape',from:'Eluru',roast:'Medium roast',made:'Cacao, Unrefined Cane Sugar',foil:'#d9432f'})]
export const at=d=>BARS.filter(x=>x.d==d)
