const API_KEY = 'sk_bfefdfb0bcd4135ec2dde7a74541c441dc8a30b84e350a81';
const BASE_URL = 'https://api.elevenlabs.io/v1';

export interface Voice {
  voice_id: string;
  name: string;
  samples: any[];
  category: string;
  fine_tuning: {
    language: string;
    is_allowed_to_fine_tune: boolean;
    fine_tuning_requested_at: string | null;
    finetuning_request_status: string;
    verification_failures: string[];
    verification_attempts_count: number;
    manual_verification_requested_at: string | null;
    verification_attempts: any[];
    slice_ids: string[];
    manual_verification: {
      extra: string;
      request_time_unix: number;
      files: any[];
    };
  };
  labels: Record<string, string>;
  description: string;
  preview_url: string;
  available_for_tiers: string[];
  settings: any;
  sharing: any;
  high_quality_base_model_ids: string[];
  safety_control: string;
}

export const getVoices = async (): Promise<Voice[]> => {
  try {
    const response = await fetch(`${BASE_URL}/voices`, {
      headers: {
        'xi-api-key': API_KEY,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Erro na API: ${response.status}`);
    }

    const data = await response.json();
    return data.voices || [];
  } catch (error) {
    console.error('Erro ao buscar vozes:', error);
    throw error;
  }
}; 