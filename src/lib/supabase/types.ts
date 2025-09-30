export type Database = {
  public: {
    Tables: {
      art_styles: {
        Row: {
          id: string;
          name: string;
          description: string;
          preview_image_url: string | null;
          prompt_addon: string;
          style_data: any;
          is_active: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['art_styles']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['art_styles']['Insert']>;
      };
      cards: {
        Row: {
          id: string;
          user_id: string;
          recipient_name: string;
          relationship: string;
          occasion: string;
          additional_details: string;
          art_style_id: string | null;
          cover_image_url: string | null;
          inside_left_image_url: string | null;
          inside_right_image_url: string | null;
          message_text: string;
          image_prompt: string;
          status: 'draft' | 'completed' | 'ordered';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['cards']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['cards']['Insert']>;
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          card_id: string;
          quantity: number;
          shipping_name: string;
          shipping_address: string;
          shipping_city: string;
          shipping_state: string;
          shipping_zip: string;
          shipping_country: string;
          stripe_session_id: string | null;
          pdf_storage_path: string | null;
          status: 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['orders']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['orders']['Insert']>;
      };
    };
  };
};
