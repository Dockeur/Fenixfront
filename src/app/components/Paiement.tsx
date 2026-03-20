import React, { useState } from 'react';
import card from "../images/card.png";
import paypal from "../images/paypal.png";
// import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
// import axios from 'axios';
// import { API_URL } from './Url';

interface ModalProps {
  isOpen: boolean;
  price: string;
  onClose: () => void;
}

const Paiement: React.FC<ModalProps> = ({ isOpen, onClose, price }) => {
  const [quantity, setQuantity] = useState<number>(1);
  const princes = parseFloat(price);
  const totalPrice = quantity * princes;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000]"
      onClick={onClose}
    >
      <div
        className="rounded-lg overflow-hidden shadow-lg h-[580px] flex flex-row gap-3 p-10 lg:p-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-full flex flex-col justify-between opacitybackcolor rounded-lg lg:px-10 px-5 lg:py-16 py-8">
          <div className='flex flex-row justify-between'>
            <h3 className="font-bold text-[23px]">Moyen de paiement</h3>
            <span onClick={onClose} className='font-bold block md:hidden'>X</span>
          </div>

          <div className="p-3 h-[60px] flex flex-row items-center bg-white rounded-[5px] justify-between">
            <div className="flex flex-row gap-2 items-center">
              {/* <img src={card} alt="Carte bancaire" /> */}
              <span className="font-bold text-[13px] lg:text-[16px]">Credit card</span>
            </div>
            <input type="radio" className="h-[26px] w-[26px] rounded-full border border-gray-200 cursor-pointer" id="paie" name="paie1" />
          </div>

          <div className="p-3 h-[60px] flex flex-row items-center bg-white rounded-[5px] justify-between">
            {/* <img src={paypal} alt="PayPal" className="h-14" /> */}
            <input type="radio" className="h-[26px] w-[26px] rounded-full border border-gray-200 cursor-pointer" id="paie" name="paie1" />
          </div>

          <div className="text-[13px] flex flex-col gap-5">
            <div className="w-full flex justify-between items-center">
              <p>Quantité</p>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-20"
              />
            </div>

            <div className="w-full flex justify-between">
              <p>Prix Unitaire</p>
              <p className="font-bold">{princes.toFixed(2)}€</p>
            </div>

            <div className="w-full h-1 graybackcolor"></div>

            <div className="w-full flex justify-between">
              <p>Total</p>
              <p className="font-bold">{totalPrice.toFixed(2)}€</p>
            </div>
          </div>

          {/* <PayPalScriptProvider options={{ 
            "clientId": "ATkL26rS3Yb9f1vGAOHvqVtZhf1dOwBuUHosLxys7NPyEVgRGiebOh8AisxWxVyu7iDj-F3mqnWDY4wV"
             }}>
            <PayPalButtons 
              createOrder={async (data, actions) => {
                const order = await axios.post(`${API_URL}/create-payment`, {
                  amount: totalPrice,
                });
                return order.data.id;
              }}
              onApprove={async (data, actions) => {
                const paymentResult = await axios.get(`${API_URL}/payment-status?paymentId=${data.orderID}`);
                console.log(paymentResult.data);
              }}
              onError={(err) => {
                console.error(err);
              }} 
            />
          </PayPalScriptProvider> */}
        </div>

        <button
          className="text-white px-4 py-2 rounded border border-white h-12 md:block hidden"
          onClick={onClose}
        >
          ✖
        </button>
      </div>
    </div>
  );
};

export default Paiement;