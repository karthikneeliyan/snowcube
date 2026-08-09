import React, { useState } from 'react';
import { OUTLETS, GOOGLE_REVIEWS } from './data/snowcubeData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CustomizeModal from './components/CustomizeModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTrackerModal from './components/OrderTrackerModal';
import GoogleReviewsSection from './components/GoogleReviewsSection';
import OutletsSection from './components/OutletsSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedOutlet, setSelectedOutlet] = useState(OUTLETS[0]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [deliveryType, setDeliveryType] = useState('delivery');
  
  const [activeOrder, setActiveOrder] = useState(null);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  
  const [reviews, setReviews] = useState(GOOGLE_REVIEWS);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Quick Add Item
  const handleQuickAdd = (item) => {
    const cartEntry = {
      item,
      quantity: 1,
      selectedCone: item.options?.cones ? item.options.cones[0] : null,
      selectedSize: null,
      selectedSpiciness: null,
      selectedCrust: null,
      selectedToppings: [],
      unitPrice: item.price,
      totalPrice: item.price,
      specialInstructions: ''
    };
    setCartItems(prev => [...prev, cartEntry]);
    showToast(`Added 1x ${item.name} to cart!`);
  };

  // Add Custom Item from Modal
  const handleAddToCart = (customEntry) => {
    setCartItems(prev => [...prev, customEntry]);
    showToast(`Added custom ${customEntry.item.name} to cart!`);
  };

  // Cart quantity update
  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems(prev => {
      const updated = [...prev];
      const target = updated[index];
      target.quantity = newQty;
      target.totalPrice = target.unitPrice * newQty;
      return updated;
    });
  };

  // Remove cart item
  const handleRemoveCartItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
    showToast('Item removed from cart');
  };

  // Order placed handler
  const handleOrderPlaced = (order) => {
    setActiveOrder(order);
    setCartItems([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setIsOrderTrackerOpen(true);
    showToast(`Order #${order.id} Placed Successfully!`);
  };

  // Add Review handler
  const handleAddReview = (newReview) => {
    setReviews(prev => [newReview, ...prev]);
    showToast('Thank you! Your Google Review has been posted.');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Toast Banner */}
      {toastMessage && (
        <div className="toast-notice">
          <span>🍦</span> {toastMessage}
        </div>
      )}

      {/* Navigation */}
      <Navbar 
        selectedOutlet={selectedOutlet}
        onSelectOutlet={() => {
          const nextIndex = (OUTLETS.findIndex(o => o.id === selectedOutlet.id) + 1) % OUTLETS.length;
          setSelectedOutlet(OUTLETS[nextIndex]);
          showToast(`Switched outlet to ${OUTLETS[nextIndex].name.split('(')[0]}`);
        }}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
        hasActiveOrder={!!activeOrder}
      />

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <Hero 
          selectedOutlet={selectedOutlet}
          onExploreMenu={() => {
            const menuEl = document.getElementById('menu-section');
            if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <MenuSection 
          onCustomizeItem={(item) => setCustomizingItem(item)}
          onQuickAdd={handleQuickAdd}
        />

        <GoogleReviewsSection 
          reviews={reviews}
          onAddReview={handleAddReview}
        />

        <OutletsSection 
          selectedOutlet={selectedOutlet}
          onSelectOutlet={(outlet) => setSelectedOutlet(outlet)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Customize Item Modal */}
      {customizingItem && (
        <CustomizeModal 
          item={customizingItem}
          onClose={() => setCustomizingItem(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Slide-over Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        deliveryType={deliveryType}
        setDeliveryType={setDeliveryType}
        appliedCoupon={appliedCoupon}
        setAppliedCoupon={setAppliedCoupon}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        deliveryType={deliveryType}
        selectedOutlet={selectedOutlet}
        appliedCoupon={appliedCoupon}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Live Order Tracker Modal */}
      {isOrderTrackerOpen && activeOrder && (
        <OrderTrackerModal 
          order={activeOrder}
          onClose={() => setIsOrderTrackerOpen(false)}
        />
      )}
    </div>
  );
}
