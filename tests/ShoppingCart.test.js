const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  // Pengujian addItem
  describe('addItem', () => {
    test('should add item when valid item given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].name).toBe('Book');
    });

    test('should increment quantity when same item added twice', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(2);
    });

    test('should throw error when item has no name', () => {
      // Arrange
      const item = { price: 1000 };

      // Act & Assert
      expect(() => cart.addItem(item)).toThrow('Invalid item');
    });

    test('should throw error when price is negative', () => {
      // Arrange
      const item = { name: 'Book', price: -1 };

      // Act & Assert
      expect(() => cart.addItem(item)).toThrow('Price cannot be negative');
    });
  });

  // Pengujian removeItem
  describe('removeItem', () => {
    test('should remove existing item', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.removeItem('Book');

      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when item does not exist', () => {
      // Arrange & Act & Assert
      expect(() => cart.removeItem('Ghost')).toThrow('Item not found');
    });
  });

  // Pengujian decreaseItem
  describe('decreaseItem', () => {
    test('should decrease item quantity correctly', () => {
      cart.addItem({ name: 'Book', price: 50000, quantity: 3 });

      cart.decreaseItem('Book', 1);

      expect(cart.items[0].quantity).toBe(2);
    });

    test('should remove item when quantity reaches zero', () => {
      cart.addItem({ name: 'Book', price: 50000, quantity: 1 });

      cart.decreaseItem('Book', 1);

      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when item does not exist', () => {
      expect(() => cart.decreaseItem('Ghost', 1)).toThrow('Item not found');
    });

    test('should throw error when quantity is invalid', () => {
      cart.addItem({ name: 'Book', price: 50000, quantity: 3 });

      expect(() => cart.decreaseItem('Book', 0)).toThrow(
        'Quantity must be greater than zero'
      );
    });
  });

  // Pengujian calculateSubtotal
  describe('calculateSubtotal', () => {
    test('should return zero when cart is empty', () => {
      // Arrange & Act
      const result = cart.calculateSubtotal();

      // Assert
      expect(result).toBe(0);
    });

    test('should calculate subtotal correctly', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
      cart.addItem({ name: 'Pen', price: 10000 });

      // Act
      const result = cart.calculateSubtotal();

      // Assert
      expect(result).toBe(110000);
    });
  });

  // Pengujian calculateTotal
  describe('calculateTotal', () => {
    test('should return subtotal without discount and tax', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const result = cart.calculateTotal();

      // Assert
      expect(result).toBe(100000);
    });

    test('should apply discount correctly', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const result = cart.calculateTotal(0.1);

      // Assert
      expect(result).toBe(90000);
    });

    test('should apply discount and tax correctly', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const result = cart.calculateTotal(0.1, 0.11);

      // Assert
      expect(result).toBe(99900);
    });

    test('should throw error when discount is invalid', () => {
      // Arrange & Act & Assert
      expect(() => cart.calculateTotal(1.5)).toThrow('Invalid discount rate');
    });

    test('should throw error when tax is invalid', () => {
      // Arrange & Act & Assert
      expect(() => cart.calculateTotal(0, -0.1)).toThrow('Invalid tax rate');
    });
  });

  // Pengujian getItemCount
  describe('getItemCount', () => {
    test('should count all item quantities', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 3 });
      cart.addItem({ name: 'Pen', price: 10000, quantity: 2 });

      // Act
      const result = cart.getItemCount();

      // Assert
      expect(result).toBe(5);
    });
  });

  // Pengujian clear
  describe('clear', () => {
    test('should empty the shopping cart', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.clear();

      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
