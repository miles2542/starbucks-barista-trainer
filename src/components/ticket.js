// Starbucks Cup Ticket Sticker Generator & Component
import { RECIPES, SIZES, MILKS } from '../data/recipes.js';

export function getRandomSizeWeighted() {
  const rand = Math.random();
  if (rand < 0.05) return 'short';
  if (rand < 0.40) return 'tall';
  if (rand < 0.80) return 'grande';
  return 'venti';
}

export function generateRandomOrder() {
  const isModified = Math.random() < 0.10;
  const recipe = RECIPES[Math.floor(Math.random() * RECIPES.length)];
  const size = getRandomSizeWeighted();

  const order = {
    recipe,
    size,
    isModified,
    milk: MILKS[0], // Whole Milk default
    shotsModifier: 0,
    syrupModifier: 0,
    requestedSyrupName: recipe.syrupName,
    ticketBox: {
      decaf: '',
      shots: '',
      syrup: '',
      milk: '',
      custom: '',
      drink: recipe.code
    }
  };

  // Caramel Macchiato can use Vanilla or Classic syrup per customer request
  if (recipe.code === 'CM') {
    const useClassic = Math.random() < 0.5;
    if (useClassic) {
      order.requestedSyrupName = 'Classic Syrup';
      order.ticketBox.syrup = 'CL';
    } else {
      order.requestedSyrupName = 'Vanilla Syrup';
      order.ticketBox.syrup = 'VN';
    }
  }

  // CDE default milk is Coconut Milk
  if (recipe.code === 'CDE') {
    order.milk = MILKS.find(m => m.id === 'coconut') || MILKS[0];
    order.ticketBox.milk = 'CO';
  }

  if (isModified) {
    const modType = Math.floor(Math.random() * 3);
    if (modType === 0 && recipe.code !== 'CDE') {
      const customMilk = MILKS[2 + Math.floor(Math.random() * (MILKS.length - 2))];
      order.milk = customMilk;
      order.ticketBox.milk = customMilk.code;
    } else if (modType === 1) {
      order.shotsModifier = 1;
      order.ticketBox.shots = '+1 Shot';
    } else if (modType === 2) {
      order.syrupModifier = 1;
      order.ticketBox.syrup = (order.ticketBox.syrup ? order.ticketBox.syrup + ' ' : '') + '+1 Pump';
    }
  }

  const names = ['Ms Quyen', 'Alex M.', 'David K.', 'Sarah T.', 'John B.', 'Emma R.'];
  const name = names[Math.floor(Math.random() * names.length)];
  const time = new Date().toTimeString().split(' ')[0];
  const orderNo = String(Math.floor(Math.random() * 9000000000) + 1000000000);

  order.meta = {
    customerName: name,
    tempAndSize: `${recipe.temp === 'iced' ? 'Iced' : 'Hot'} / ${size.charAt(0).toUpperCase() + size.slice(1)}`,
    time,
    orderNo,
    itemCount: '1 of 1'
  };

  return order;
}

export function renderTicketHTML(order) {
  const { meta, ticketBox } = order;

  return `
    <div class="ticket-sticker">
      <div class="ticket-brand">STARBUCKS<sup>®</sup></div>
      <div class="ticket-header">
        <div class="customer-name">${meta.customerName}</div>
        <div class="temp-size">${meta.tempAndSize}</div>
      </div>

      <div class="ticket-box-grid">
        <div class="box-cell">
          <span class="box-label">Decaf</span>
          <span class="box-value">${ticketBox.decaf}</span>
        </div>
        <div class="box-cell">
          <span class="box-label">Shots</span>
          <span class="box-value">${ticketBox.shots}</span>
        </div>
        <div class="box-cell">
          <span class="box-label">Syrup</span>
          <span class="box-value">${ticketBox.syrup}</span>
        </div>
        <div class="box-cell">
          <span class="box-label">Milk</span>
          <span class="box-value">${ticketBox.milk}</span>
        </div>
        <div class="box-cell">
          <span class="box-label">Custom</span>
          <span class="box-value">${ticketBox.custom}</span>
        </div>
        <div class="box-cell drink-code-cell">
          <span class="box-label">Drink</span>
          <span class="box-value drink-code">${ticketBox.drink}</span>
        </div>
      </div>

      <div class="ticket-footer">
        <div class="order-summary">${order.recipe.name} (${order.size.toUpperCase()})</div>
        <div class="meta-row">Time ordered: ${meta.time}</div>
        <div class="meta-row">Order No: ${meta.orderNo}</div>
        <div class="meta-row">To Go</div>
        <div class="meta-row">${meta.itemCount}</div>
      </div>
    </div>
  `;
}
