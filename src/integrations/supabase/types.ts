export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      deployed_tokens: {
        Row: {
          contract_address: string
          created_at: string
          current_supply: number | null
          funding_raised: number | null
          id: string
          investor_count: number | null
          is_active: boolean | null
          token_name: string
          token_symbol: string
          tokenization_request_id: string
          total_supply: number | null
          updated_at: string
        }
        Insert: {
          contract_address: string
          created_at?: string
          current_supply?: number | null
          funding_raised?: number | null
          id?: string
          investor_count?: number | null
          is_active?: boolean | null
          token_name: string
          token_symbol: string
          tokenization_request_id: string
          total_supply?: number | null
          updated_at?: string
        }
        Update: {
          contract_address?: string
          created_at?: string
          current_supply?: number | null
          funding_raised?: number | null
          id?: string
          investor_count?: number | null
          is_active?: boolean | null
          token_name?: string
          token_symbol?: string
          tokenization_request_id?: string
          total_supply?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deployed_tokens_tokenization_request_id_fkey"
            columns: ["tokenization_request_id"]
            isOneToOne: false
            referencedRelation: "tokenization_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      kyc_submissions: {
        Row: {
          address: string
          city: string
          comments: string | null
          country: string
          created_at: string
          date_of_birth: string
          first_name: string
          id: string
          id_number: string
          id_type: string
          last_name: string
          postal_code: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          state: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          address: string
          city: string
          comments?: string | null
          country: string
          created_at?: string
          date_of_birth: string
          first_name: string
          id?: string
          id_number: string
          id_type: string
          last_name: string
          postal_code: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          state: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          city?: string
          comments?: string | null
          country?: string
          created_at?: string
          date_of_birth?: string
          first_name?: string
          id?: string
          id_number?: string
          id_type?: string
          last_name?: string
          postal_code?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          state?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notification_signups: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          updated_at: string
          username: string | null
          wallet_address: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id: string
          updated_at?: string
          username?: string | null
          wallet_address?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          updated_at?: string
          username?: string | null
          wallet_address?: string | null
        }
        Relationships: []
      }
      tokenization_requests: {
        Row: {
          approved_at: string | null
          asset_description: string | null
          asset_location: string | null
          asset_name: string
          asset_type: string
          asset_value: number | null
          company: string | null
          contract_address: string | null
          created_at: string
          deployed_at: string | null
          email: string
          first_name: string
          funding_duration: number | null
          funding_target: number | null
          id: string
          last_name: string
          min_investment: number | null
          ownership: string | null
          phone: string | null
          rejection_reason: string | null
          status: string
          timeline: string | null
          token_symbol: string | null
          tokenization_goals: string | null
          tokenization_standard: string
          updated_at: string
          user_id: string
        }
        Insert: {
          approved_at?: string | null
          asset_description?: string | null
          asset_location?: string | null
          asset_name: string
          asset_type: string
          asset_value?: number | null
          company?: string | null
          contract_address?: string | null
          created_at?: string
          deployed_at?: string | null
          email: string
          first_name: string
          funding_duration?: number | null
          funding_target?: number | null
          id?: string
          last_name: string
          min_investment?: number | null
          ownership?: string | null
          phone?: string | null
          rejection_reason?: string | null
          status?: string
          timeline?: string | null
          token_symbol?: string | null
          tokenization_goals?: string | null
          tokenization_standard: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          asset_description?: string | null
          asset_location?: string | null
          asset_name?: string
          asset_type?: string
          asset_value?: number | null
          company?: string | null
          contract_address?: string | null
          created_at?: string
          deployed_at?: string | null
          email?: string
          first_name?: string
          funding_duration?: number | null
          funding_target?: number | null
          id?: string
          last_name?: string
          min_investment?: number | null
          ownership?: string | null
          phone?: string | null
          rejection_reason?: string | null
          status?: string
          timeline?: string | null
          token_symbol?: string | null
          tokenization_goals?: string | null
          tokenization_standard?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      user_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      user_role: ["admin", "user"],
    },
  },
} as const
