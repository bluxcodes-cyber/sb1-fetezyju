export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          phone: string | null
          role: 'student' | 'instructor' | 'driver' | 'admin'
          city: string | null
          address: string | null
          cnh: string | null
          cpf: string | null
          birth_date: string | null
          avatar_url: string | null
          is_active: boolean
          can_be_driver: boolean
          driver_subscription_active: boolean
          rating: number
          total_rides: number
          total_lessons: number
          total_earnings: number
          total_spent: number
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          phone?: string | null
          role?: 'student' | 'instructor' | 'driver' | 'admin'
          city?: string | null
          address?: string | null
          cnh?: string | null
          cpf?: string | null
          birth_date?: string | null
          avatar_url?: string | null
          is_active?: boolean
          can_be_driver?: boolean
          driver_subscription_active?: boolean
          rating?: number
          total_rides?: number
          total_lessons?: number
          total_earnings?: number
          total_spent?: number
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          phone?: string | null
          role?: 'student' | 'instructor' | 'driver' | 'admin'
          city?: string | null
          address?: string | null
          cnh?: string | null
          cpf?: string | null
          birth_date?: string | null
          avatar_url?: string | null
          is_active?: boolean
          can_be_driver?: boolean
          driver_subscription_active?: boolean
          rating?: number
          total_rides?: number
          total_lessons?: number
          total_earnings?: number
          total_spent?: number
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      instructors: {
        Row: {
          id: string
          user_id: string | null
          experience_years: number
          specialties: string[] | null
          car_type: string | null
          hourly_rate: number
          approval_rate: number
          total_students: number
          available: boolean
          next_available_slot: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          experience_years?: number
          specialties?: string[] | null
          car_type?: string | null
          hourly_rate?: number
          approval_rate?: number
          total_students?: number
          available?: boolean
          next_available_slot?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          experience_years?: number
          specialties?: string[] | null
          car_type?: string | null
          hourly_rate?: number
          approval_rate?: number
          total_students?: number
          available?: boolean
          next_available_slot?: string | null
          created_at?: string
        }
      }
      drivers: {
        Row: {
          id: string
          user_id: string | null
          vehicle_model: string | null
          vehicle_plate: string | null
          vehicle_year: number | null
          license_number: string | null
          is_online: boolean
          current_location: string | null
          total_trips: number
          acceptance_rate: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          vehicle_model?: string | null
          vehicle_plate?: string | null
          vehicle_year?: number | null
          license_number?: string | null
          is_online?: boolean
          current_location?: string | null
          total_trips?: number
          acceptance_rate?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          vehicle_model?: string | null
          vehicle_plate?: string | null
          vehicle_year?: number | null
          license_number?: string | null
          is_online?: boolean
          current_location?: string | null
          total_trips?: number
          acceptance_rate?: number
          created_at?: string
        }
      }
      lessons: {
        Row: {
          id: string
          student_id: string | null
          instructor_id: string | null
          lesson_type: string
          scheduled_date: string
          duration_minutes: number
          location_address: string | null
          location_coords: string | null
          status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          price: number | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          student_id?: string | null
          instructor_id?: string | null
          lesson_type: string
          scheduled_date: string
          duration_minutes?: number
          location_address?: string | null
          location_coords?: string | null
          status?: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          price?: number | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          student_id?: string | null
          instructor_id?: string | null
          lesson_type?: string
          scheduled_date?: string
          duration_minutes?: number
          location_address?: string | null
          location_coords?: string | null
          status?: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          price?: number | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      rides: {
        Row: {
          id: string
          passenger_id: string | null
          driver_id: string | null
          origin_address: string
          destination_address: string
          origin_coords: string | null
          destination_coords: string | null
          status: 'requested' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
          fare: number | null
          distance_km: number | null
          duration_minutes: number | null
          requested_at: string
          accepted_at: string | null
          started_at: string | null
          completed_at: string | null
          cancelled_at: string | null
          cancellation_reason: string | null
          created_at: string
        }
        Insert: {
          id?: string
          passenger_id?: string | null
          driver_id?: string | null
          origin_address: string
          destination_address: string
          origin_coords?: string | null
          destination_coords?: string | null
          status?: 'requested' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
          fare?: number | null
          distance_km?: number | null
          duration_minutes?: number | null
          requested_at?: string
          accepted_at?: string | null
          started_at?: string | null
          completed_at?: string | null
          cancelled_at?: string | null
          cancellation_reason?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          passenger_id?: string | null
          driver_id?: string | null
          origin_address?: string
          destination_address?: string
          origin_coords?: string | null
          destination_coords?: string | null
          status?: 'requested' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
          fare?: number | null
          distance_km?: number | null
          duration_minutes?: number | null
          requested_at?: string
          accepted_at?: string | null
          started_at?: string | null
          completed_at?: string | null
          cancelled_at?: string | null
          cancellation_reason?: string | null
          created_at?: string
        }
      }
      payments: {
        Row: {
          id: string
          user_id: string | null
          ride_id: string | null
          lesson_id: string | null
          amount: number
          platform_fee: number
          payment_method: string | null
          status: 'pending' | 'completed' | 'failed' | 'refunded'
          processed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          ride_id?: string | null
          lesson_id?: string | null
          amount: number
          platform_fee?: number
          payment_method?: string | null
          status?: 'pending' | 'completed' | 'failed' | 'refunded'
          processed_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          ride_id?: string | null
          lesson_id?: string | null
          amount?: number
          platform_fee?: number
          payment_method?: string | null
          status?: 'pending' | 'completed' | 'failed' | 'refunded'
          processed_at?: string | null
          created_at?: string
        }
      }
      ratings: {
        Row: {
          id: string
          ride_id: string | null
          lesson_id: string | null
          rater_id: string | null
          rated_id: string | null
          rating: number | null
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          ride_id?: string | null
          lesson_id?: string | null
          rater_id?: string | null
          rated_id?: string | null
          rating?: number | null
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          ride_id?: string | null
          lesson_id?: string | null
          rater_id?: string | null
          rated_id?: string | null
          rating?: number | null
          comment?: string | null
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string | null
          title: string
          message: string
          type: string
          read: boolean
          data: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          title: string
          message: string
          type?: string
          read?: boolean
          data?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          title?: string
          message?: string
          type?: string
          read?: boolean
          data?: Json | null
          created_at?: string
        }
      }
      vehicle_documents: {
        Row: {
          id: string
          user_id: string
          vehicle_brand: string
          vehicle_model: string
          vehicle_year: number
          vehicle_plate: string
          vehicle_color: string
          cnh_category: string
          crlv_number: string | null
          crlv_document_url: string | null
          vehicle_photo_url: string | null
          insurance_policy: string | null
          insurance_expiry: string | null
          vehicle_inspection_date: string | null
          additional_info: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          vehicle_brand: string
          vehicle_model: string
          vehicle_year: number
          vehicle_plate: string
          vehicle_color: string
          cnh_category: string
          crlv_number?: string | null
          crlv_document_url?: string | null
          vehicle_photo_url?: string | null
          insurance_policy?: string | null
          insurance_expiry?: string | null
          vehicle_inspection_date?: string | null
          additional_info?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          vehicle_brand?: string
          vehicle_model?: string
          vehicle_year?: number
          vehicle_plate?: string
          vehicle_color?: string
          cnh_category?: string
          crlv_number?: string | null
          crlv_document_url?: string | null
          vehicle_photo_url?: string | null
          insurance_policy?: string | null
          insurance_expiry?: string | null
          vehicle_inspection_date?: string | null
          additional_info?: Json
          created_at?: string
          updated_at?: string
        }
      }
      approval_requests: {
        Row: {
          id: string
          user_id: string
          request_type: string
          status: string
          submitted_at: string
          reviewed_at: string | null
          reviewed_by: string | null
          rejection_reason: string | null
          admin_notes: string | null
          documents_complete: boolean
          background_check_complete: boolean
        }
        Insert: {
          id?: string
          user_id: string
          request_type: string
          status?: string
          submitted_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          rejection_reason?: string | null
          admin_notes?: string | null
          documents_complete?: boolean
          background_check_complete?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          request_type?: string
          status?: string
          submitted_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          rejection_reason?: string | null
          admin_notes?: string | null
          documents_complete?: boolean
          background_check_complete?: boolean
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      validate_cpf: {
        Args: {
          cpf_input: string
        }
        Returns: boolean
      }
      validate_vehicle_plate: {
        Args: {
          plate: string
        }
        Returns: boolean
      }
    }
    Enums: {
      user_role: 'student' | 'instructor' | 'driver' | 'admin'
      lesson_status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
      ride_status: 'requested' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
      payment_status: 'pending' | 'completed' | 'failed' | 'refunded'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}