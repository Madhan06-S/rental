// FREELANCING DEMO: LocalStorage Fake Supabase Client
// Bypasses the need for cloud credentials or Docker for instant localized execution.

import { randomUUID } from 'crypto';

class MockAuth {
  private getSessionData() {
    if (typeof window === 'undefined') return null;
    const sessionStr = localStorage.getItem('mockSession');
    return sessionStr ? JSON.parse(sessionStr) : null;
  }

  async signUp({ email, password, options }: any) {
    if (typeof window !== 'undefined') {
      const newUser = { id: crypto.randomUUID(), email, user_metadata: options?.data || {} };
      localStorage.setItem('mockSession', JSON.stringify({ user: newUser }));
      
      // Seed initial admin data if this is the first user
      if (!localStorage.getItem('admin_booking_summary')) {
         localStorage.setItem('admin_booking_summary', JSON.stringify([
           { id: 1, booking_ref: 'RC-2026-00341', customer_name: newUser.user_metadata.full_name || 'Ananya Sharma', customer_phone: newUser.user_metadata.phone || '+91 98765 43210', vehicle_name: 'BMW 5 Series', rental_mode: 'with_driver', status: 'active', total_amount: '6500.00' },
           { id: 2, booking_ref: 'RC-2026-00342', customer_name: 'Rahul Verma', customer_phone: '+91 87654 32109', vehicle_name: 'Toyota Innova Crysta', rental_mode: 'self_drive', status: 'confirmed', total_amount: '1899.00' },
         ]));
      }

      // Automatically assume admin for seamless demo
       localStorage.setItem('profiles', JSON.stringify([
           { id: newUser.id, full_name: newUser.user_metadata.full_name || 'Admin Demo', role: email.includes('admin') ? 'admin' : 'admin' }
       ]));

      return { data: { user: newUser }, error: null };
    }
    return { data: null, error: { message: 'Server context' } };
  }

  async signInWithPassword({ email, password }: any) {
    if (typeof window !== 'undefined') {
      // Allow any credentials to work
      const user = { id: crypto.randomUUID(), email };
      localStorage.setItem('mockSession', JSON.stringify({ user }));
      return { data: { session: { user } }, error: null };
    }
    return { data: null, error: { message: 'Server context' } };
  }

  async getSession() {
    return { data: { session: this.getSessionData() }, error: null };
  }
  
  async getUser() {
    const session = this.getSessionData();
    return { data: { user: session?.user || null }, error: null };
  }

  async signOut() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mockSession');
    }
  }
}

class MockQuery {
  private tableName: string;
  private filters: any = {};
  private singleRes = false;
  private limitCount = Infinity;
  private operation: string = 'select';
  private insertData: any = null;

  constructor(tableName: string) {
    this.tableName = tableName;
  }

  select(query: string = '*') {
    return this;
  }

  eq(column: string, value: any) {
    this.filters[column] = value;
    return this;
  }

  single() {
    this.singleRes = true;
    return this;
  }

  order(column: string, opts: any) {
    return this;
  }
  
  limit(count: number) {
    this.limitCount = count;
    return this;
  }

  insert(insertData: any) {
    this.operation = 'insert';
    this.insertData = insertData;
    return this;
  }

  async _execute() {
    if (typeof window === 'undefined') return { data: null, error: null };

    // Default mock data based on table name mappings
    let data: any[] = [];
    
    if (this.tableName === 'profiles') {
      const stored = localStorage.getItem('profiles');
      data = stored ? JSON.parse(stored) : [{ id: 'mock', full_name: 'System Admin', role: 'admin' }];
    } else if (this.tableName === 'admin_revenue_summary') {
      const stored = localStorage.getItem('admin_revenue_summary');
      data = stored ? JSON.parse(stored) : [{ month: '2026-03-01', total_payments: 45, total_revenue: 125000, upi_revenue: 85000, card_revenue: 40000, cash_revenue: 0 }];
    } else if (this.tableName === 'admin_booking_summary') {
      const stored = localStorage.getItem('admin_booking_summary');
      data = stored ? JSON.parse(stored) : [];
      if (data.length === 0) {
          data = [
             { id: 1, booking_ref: 'RC-2026-00341', customer_name: 'System Demo', customer_phone: '+91 91234 56789', vehicle_name: 'Auto-seeded BMW', rental_mode: 'self_drive', status: 'pending', total_amount: '4000.00' }
          ]
      }
    } else if (this.tableName === 'vehicles') {
      const stored = localStorage.getItem('vehicles');
      if (stored) {
        data = JSON.parse(stored);
      } else {
        data = [
          { id: crypto.randomUUID(), name: "Maruti Swift", category: "hatchback", price_per_day: 799, images: ["https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800"], features: ["Fuel Efficient", "Compact", "USB Charger", "AC"], rating: 4.6, is_available: true, location_name: "Gandhipuram, Coimbatore", transmission: "Manual", fuel_type: "Petrol" },
          { id: crypto.randomUUID(), name: "Hyundai i20", category: "hatchback", price_per_day: 999, images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?w=800"], features: ["Premium Audio", "Reverse Camera", "Spacious", "Bluetooth"], rating: 4.7, is_available: true, location_name: "RS Puram, Coimbatore", transmission: "Manual", fuel_type: "Petrol" },
          { id: crypto.randomUUID(), name: "Honda City", category: "sedan", price_per_day: 1299, images: ["https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800"], features: ["Sunroof", "Alloy Wheels", "Smooth Drive", "Bluetooth"], rating: 4.7, is_available: true, location_name: "Peelamedu, Coimbatore", transmission: "Automatic", fuel_type: "Petrol" },
          { id: crypto.randomUUID(), name: "Hyundai Creta", category: "suv", price_per_day: 1599, images: ["https://images.unsplash.com/photo-1629896942959-1e3df6a16147?w=800"], features: ["Panoramic Sunroof", "Ventilated Seats", "Cruise Control", "LED DRLs"], rating: 4.8, is_available: true, location_name: "Saibaba Colony, Coimbatore", transmission: "Automatic", fuel_type: "Diesel" },
          { id: crypto.randomUUID(), name: "Toyota Innova Crysta", category: "muv", price_per_day: 1899, images: ["https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800"], features: ["7 Seats", "Ultimate Comfort", "Rear AC", "Spacious"], rating: 4.8, is_available: true, location_name: "Avinashi Road, Coimbatore", transmission: "Manual", fuel_type: "Diesel" },
          { id: crypto.randomUUID(), name: "Mahindra XUV700", category: "suv", price_per_day: 2499, images: ["https://images.unsplash.com/photo-1605893477799-b99e3b8b9347?w=800"], features: ["ADAS Level 2", "Sony Audio", "Smart Door Handles", "7 Seats"], rating: 4.9, is_available: true, location_name: "Saravanampatti, Coimbatore", transmission: "Automatic", fuel_type: "Diesel" },
          { id: crypto.randomUUID(), name: "Toyota Fortuner", category: "suv", price_per_day: 3499, images: ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800"], features: ["4x4 Drive", "Rugged", "Premium Leather", "High Ground Clearance"], rating: 4.9, is_available: true, location_name: "Race Course, Coimbatore", transmission: "Automatic", fuel_type: "Diesel" },
          { id: crypto.randomUUID(), name: "BMW 5 Series", category: "luxury", price_per_day: 4999, images: ["https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800"], features: ["Leather Seats", "Sunroof", "ADAS", "Premium Audio"], rating: 4.9, is_available: true, location_name: "Coimbatore Airport", transmission: "Automatic", fuel_type: "Petrol" }
        ];
        localStorage.setItem('vehicles', JSON.stringify(data));
      }
    }

    if (this.operation === 'insert') {
       const newItem = { id: crypto.randomUUID(), ...this.insertData };
       data.unshift(newItem); // Add to top
       localStorage.setItem(this.tableName, JSON.stringify(data));
       return { data: [newItem], error: null };
    }

    let result = data;
    
    // Apply eq filters (mocking simple exact match)
    if (Object.keys(this.filters).length > 0) {
      result = result.filter(item => {
         for (let key in this.filters) {
            if (item[key] !== this.filters[key]) return false;
         }
         return true;
      });
    }
    
    if (this.singleRes) {
      result = result[0] || null;
    }

    return { data: result, error: null };
  }

  then(onfulfilled?: (value: any) => any, onrejected?: (reason: any) => any) {
    return this._execute().then(onfulfilled, onrejected);
  }
}

class MockSupabase {
  auth = new MockAuth();

  from(tableName: string) {
    return new MockQuery(tableName);
  }
}

export const supabase = new MockSupabase() as any;
