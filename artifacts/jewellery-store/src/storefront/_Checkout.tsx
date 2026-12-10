import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BASE, Frame, Notice, photo } from './_shared';
import { setMarket, useMarket } from './_market';
import { deliveryMethods, deliveryNames, setCheckoutDelivery, useCheckoutDelivery } from './_delivery';
import { money } from './_shared';
import { addressErrors, addressMarket, saveCheckout, useCheckoutState, type AddressField } from './_checkout-state';
import { OrderSummary, useOrderSummary } from './_OrderSummary';
import './Checkout.css';

type Step='Delivery'|'Payment';
const fields: {key:AddressField;label:string;autoComplete:string;placeholder?:string;full?:boolean;type?:string;caps?:'words'|'sentences'|'none'}[]=[
  {key:'firstName',label:'First name',autoComplete:'given-name',placeholder:'First name',caps:'words'},
  {key:'lastName',label:'Last name',autoComplete:'family-name',placeholder:'Last name',caps:'words'},
  {key:'email',label:'Email address',autoComplete:'email',placeholder:'you@example.com',full:true,type:'email',caps:'none'},
  {key:'phone',label:'Phone number',autoComplete:'tel',full:true,type:'tel'},
  {key:'address1',label:'Address',autoComplete:'address-line1',placeholder:'Street address',full:true,caps:'sentences'},
  {key:'address2',label:'Address line 2 (optional)',autoComplete:'address-line2',full:true,caps:'sentences'},
  {key:'city',label:'City',autoComplete:'address-level2',placeholder:'City',caps:'words'},
  {key:'postcode',label:'Postcode',autoComplete:'postal-code',placeholder:'e.g. 50450',caps:'none'},
];
export function Checkout({initialStep,noCod=false}:{initialStep:Step;noCod?:boolean}) {
  const [step,setStep]=useState(initialStep);
  const [confirmed,setConfirmed]=useState(false);
  const [errors,setErrors]=useState<Partial<Record<AddressField,string>>>({});
  const [reservedHeight,setReservedHeight]=useState<number>();
  const main=useRef<HTMLElement>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const state=useCheckoutState();
  const market=useMarket();
  const checkout=useCheckoutDelivery();
  const {lines,quote}=useOrderSummary();
  const valid=Object.keys(addressErrors(state.address)).length===0 && lines.length>0;
  const detected=addressMarket(state.address);
  const mismatch=detected && detected!==market ? detected : null;
  const paymentMethod=noCod&&state.payment==='cod'?'online':state.payment;
  useEffect(()=>{setStep(initialStep);setConfirmed(false);},[initialStep]);
  useEffect(()=>{
    const onPop=()=>{setStep(/\/(?:Payment(?:Preview)?|payment)\/?$/.test(location.pathname)?'Payment':'Delivery');setConfirmed(false);};
    window.addEventListener('popstate',onPop);
    return ()=>window.removeEventListener('popstate',onPop);
  },[]);
  function navigate(next:Step) {
    if(next===step)return;
    setReservedHeight(main.current?.getBoundingClientRect().height);
    history.pushState({},'',`${BASE}checkout/${next==='Payment'?'payment':'delivery'}`);
    setStep(next);setConfirmed(false);
    requestAnimationFrame(()=>{
      heading.current?.focus({preventScroll:true});
      main.current?.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function submit(event:FormEvent) {
    event.preventDefault();
    if(!valid)return;
    saveCheckout({deliverySaved:true});
    navigate('Payment');
  }
  return <Frame><Notice/><div className="hg-checkout-surface">
    <div className="hg-checkout-header"><div className="container"><img src={photo('helora-wordmark.png')} alt="HELORA"/></div></div>
    <main className="container hg-page hg-checkout hg-checkout-refined">
      <section className="hg-checkout-main" ref={main} style={reservedHeight?{minHeight:reservedHeight}:undefined}>
        <nav className="hg-checkout-progress" aria-label="Checkout progress">
          {step==='Payment'?<a href={`${BASE}Delivery`} onClick={e=>{e.preventDefault();navigate('Delivery');}}><Check size={12}/>Details</a>:<span className="active" aria-current="step">Details</span>}
          <span aria-hidden="true">—</span><span className={step==='Payment'?'active':''} aria-current={step==='Payment'?'step':undefined}>Payment</span>
        </nav>
        <div className="hg-checkout-step" key={step}>
          <p className="hg-eyebrow">{step==='Delivery'?'Your details / 01':'The final detail / 02'}</p>
          <h1 ref={heading} tabIndex={-1}>{step}</h1>
          {step==='Delivery'?<form noValidate onSubmit={submit} className="hg-form-stack hg-delivery-form">
            <section className="hg-checkout-section"><h2>Contact &amp; address</h2>
              <div className="hg-field-grid">
                {fields.map(field=><div className={`hg-field ${field.full?'full':''}`} key={field.key}>
                  <label htmlFor={`checkout-${field.key}`}>{field.label}{field.key==='phone'&&<span className="hg-field-optional"> (optional · for delivery updates)</span>}</label>
                  <input id={`checkout-${field.key}`} name={field.key} value={state.address[field.key]} type={field.type??'text'} autoComplete={field.autoComplete} autoCapitalize={field.caps??'none'} spellCheck={false} inputMode={field.key==='postcode'?'numeric':undefined} placeholder={field.placeholder}
                    required={!['phone','address2'].includes(field.key)}
                    aria-invalid={!!errors[field.key]} aria-describedby={errors[field.key]?`error-${field.key}`:undefined}
                    onChange={e=>saveCheckout({address:{...state.address,[field.key]:e.target.value}})}
                    onBlur={()=>setErrors(previous=>({...previous,[field.key]:addressErrors(state.address)[field.key]}))}/>
                  {errors[field.key]&&<span id={`error-${field.key}`} className="hg-field-error">{errors[field.key]}</span>}
                  {field.key==='postcode'&&mismatch&&<span className="hg-region-notice">Your address is in {mismatch==='SG'?'Singapore':'Malaysia'}. Switch to {mismatch==='SG'?'S$':'RM'} prices? <button type="button" onClick={()=>{setMarket(mismatch);saveCheckout({address:{...state.address,country:mismatch}});setErrors(previous=>({...previous,postcode:undefined,country:undefined}));}}>Switch</button></span>}
                </div>)}
                <label className="hg-field full">Country<select autoComplete="country" value={state.address.country} required onChange={e=>saveCheckout({address:{...state.address,country:e.target.value}})} onBlur={()=>setErrors(previous=>({...previous,country:addressErrors(state.address).country}))} aria-invalid={!!errors.country} aria-describedby={errors.country?'error-country':undefined}><option value="">Select country</option><option value="MY">Malaysia</option><option value="SG">Singapore</option></select>{errors.country&&<span id="error-country" className="hg-field-error">{errors.country}</span>}</label>
                {market==='MY'&&<label className="hg-field full">State<select autoComplete="address-level1" value={checkout.state} onChange={e=>setCheckoutDelivery({...checkout,state:e.target.value})} data-testid="delivery-state"><option value="" disabled>Select state</option>{['Kuala Lumpur','Selangor','Penang','Johor','Sabah','Sarawak','Labuan','Other'].map(name=><option key={name}>{name}</option>)}</select></label>}
              </div>
            </section>
            <section className="hg-checkout-section"><h2>Choose a delivery method</h2><div className="hg-method-list">
              {deliveryMethods.map(method=><label key={method} className={`hg-choice ${checkout.method===method?'selected':''}`}><input type="radio" name="delivery" checked={checkout.method===method} onChange={()=>setCheckoutDelivery({...checkout,method})} data-testid={`delivery-${method}`}/><span><strong>{deliveryNames[method]} · {method==='standard'&&quote.freeStandard?'Free':money(quote.options[method].price,market)}</strong><small>Usually arrives in {quote.options[method].days} working days.</small></span></label>)}
            </div></section>
            <div className="hg-form-actions"><a href={`${BASE}Bag`}>← Return to bag</a><button className="hg-btn" disabled={!valid} type="submit">CONTINUE TO PAYMENT →</button></div>
          </form>:<>
            <p className="hg-payment-intro">Choose a sample payment method to see the confirmation state.</p>
            {state.deliverySaved&&<div className="hg-state" role="status">Delivery choice noted for this preview. Your details were not sent or saved.</div>}
            {confirmed?<div className="hg-products-empty" role="status"><Check size={28} color="var(--forest)"/><h2>Preview complete.</h2><p>No payment was taken and no order was placed.</p><a className="hg-btn hg-btn-outline" href={`${BASE}Orders`}>VIEW SAMPLE ORDERS</a></div>:lines.length?<div className="hg-form-stack hg-payment-form">
              {(noCod?[
                ['online','Online banking','A design-only selection. No provider connection.'],
                ['wallet','Digital wallet','A sample option; no wallet will open.'],
              ]:[
                ['online','Online banking','A design-only selection. No provider connection.'],
                ['wallet','Digital wallet','A sample option; no wallet will open.'],
                ['cod','Cash on delivery','A preview choice only.'],
              ]).map(([id,title,description])=><label key={id} className={`hg-choice ${paymentMethod===id?'selected':''}`}><input type="radio" name="pay" checked={paymentMethod===id} onChange={()=>saveCheckout({payment:id})}/><span><strong>{title}</strong><small>{description}</small></span></label>)}
              <div className="hg-notice-inline">For your safety, this prototype does not request card numbers, banking credentials, or wallet details.</div>
              <div className="hg-form-actions"><a href={`${BASE}Delivery`} onClick={e=>{e.preventDefault();navigate('Delivery');}}>← Return to delivery</a><button className="hg-btn" disabled={!valid||!paymentMethod} onClick={()=>{if(valid)setConfirmed(true);}}>CONFIRM DEMO ONLY <ArrowRight size={15}/></button></div>
            </div>:<div className="hg-products-empty"><h2>Your bag is empty.</h2><p>Add a piece before opening the payment preview.</p><a className="hg-btn hg-btn-outline" href={`${BASE}Bag`}>RETURN TO BAG</a></div>}
          </>}
        </div>
      </section>
      <OrderSummary/>
    </main>
  </div></Frame>;
}
