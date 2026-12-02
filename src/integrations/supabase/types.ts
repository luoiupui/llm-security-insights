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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      bench_cases: {
        Row: {
          created_at: string
          id: string
          language: string
          license: string
          metadata: NonNullable<Json>
          publisher: string
          raw_text: string
          retrieved_at: string
          source_feed: string
          source_url: string
          stratum: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language?: string
          license: string
          metadata?: NonNullable<Json>
          publisher: string
          raw_text: string
          retrieved_at?: string
          source_feed: string
          source_url: string
          stratum: string
          title?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          language?: string
          license?: string
          metadata?: NonNullable<Json>
          publisher?: string
          raw_text?: string
          retrieved_at?: string
          source_feed?: string
          source_url?: string
          stratum?: string
          title?: string | null
        }
        Relationships: []
      }
      bench_runs: {
        Row: {
          case_id: string
          created_at: string
          error: string | null
          finished_at: string | null
          id: string
          metrics: Json | null
          pathway: string
          run_batch: string
          started_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          metrics?: Json | null
          pathway: string
          run_batch: string
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          case_id?: string
          created_at?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          metrics?: Json | null
          pathway?: string
          run_batch?: string
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bench_runs_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "bench_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_entries: {
        Row: {
          created_at: string
          description: string | null
          external_id: string
          id: string
          kb_type: string
          metadata: Json | null
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          external_id: string
          id?: string
          kb_type: string
          metadata?: Json | null
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          external_id?: string
          id?: string
          kb_type?: string
          metadata?: Json | null
          name?: string
        }
        Relationships: []
      }
      kg_causal_links: {
        Row: {
          causal_type: string
          cause: string
          confidence: number | null
          created_at: string
          effect: string
          evidence: string | null
          id: string
          mitre_tactic: string | null
          report_id: string | null
          temporal_order: number | null
        }
        ComputedFields: never
        Insert: {
          causal_type: string
          cause: string
          confidence?: number | null
          created_at?: string
          effect: string
          evidence?: string | null
          id?: string
          mitre_tactic?: string | null
          report_id?: string | null
          temporal_order?: number | null
        }
        Update: {
          causal_type?: string
          cause?: string
          confidence?: number | null
          created_at?: string
          effect?: string
          evidence?: string | null
          id?: string
          mitre_tactic?: string | null
          report_id?: string | null
          temporal_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "kg_causal_links_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "threat_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      kg_conflict_rule_candidates: {
        Row: {
          created_at: string
          domain: string | null
          evidence_run_ids: string[] | null
          id: string
          llm_confidence: number | null
          rationale: string
          reviewer_note: string | null
          rule_key: string
          status: string
          taxonomy: string
          then_violation: NonNullable<Json>
          updated_at: string
          when_pattern: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain?: string | null
          evidence_run_ids?: string[] | null
          id?: string
          llm_confidence?: number | null
          rationale: string
          reviewer_note?: string | null
          rule_key: string
          status?: string
          taxonomy: string
          then_violation: NonNullable<Json>
          updated_at?: string
          when_pattern: NonNullable<Json>
        }
        Update: {
          created_at?: string
          domain?: string | null
          evidence_run_ids?: string[] | null
          id?: string
          llm_confidence?: number | null
          rationale?: string
          reviewer_note?: string | null
          rule_key?: string
          status?: string
          taxonomy?: string
          then_violation?: NonNullable<Json>
          updated_at?: string
          when_pattern?: NonNullable<Json>
        }
        Relationships: []
      }
      kg_corroborated_findings: {
        Row: {
          conf_behavioral: number
          conf_narrative: number
          created_at: string
          evidence_window_end: string | null
          evidence_window_start: string | null
          flow_ref: string
          fusion_method: string
          id: string
          provenance: NonNullable<Json>
          report_id: string | null
          ttp_name: string
          ttp_ref: string | null
        }
        ComputedFields: never
        Insert: {
          conf_behavioral: number
          conf_narrative: number
          created_at?: string
          evidence_window_end?: string | null
          evidence_window_start?: string | null
          flow_ref: string
          fusion_method?: string
          id?: string
          provenance?: NonNullable<Json>
          report_id?: string | null
          ttp_name: string
          ttp_ref?: string | null
        }
        Update: {
          conf_behavioral?: number
          conf_narrative?: number
          created_at?: string
          evidence_window_end?: string | null
          evidence_window_start?: string | null
          flow_ref?: string
          fusion_method?: string
          id?: string
          provenance?: NonNullable<Json>
          report_id?: string | null
          ttp_name?: string
          ttp_ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kg_corroborated_findings_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "threat_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kg_corroborated_findings_ttp_ref_fkey"
            columns: ["ttp_ref"]
            isOneToOne: false
            referencedRelation: "kg_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      kg_entities: {
        Row: {
          canonical_name: string
          confidence: number | null
          context: string | null
          created_at: string
          entity_type: string
          id: string
          mitre_id: string | null
          name: string
          report_id: string | null
          source_modality: string
          stix_type: string | null
        }
        ComputedFields: never
        Insert: {
          canonical_name: string
          confidence?: number | null
          context?: string | null
          created_at?: string
          entity_type: string
          id?: string
          mitre_id?: string | null
          name: string
          report_id?: string | null
          source_modality?: string
          stix_type?: string | null
        }
        Update: {
          canonical_name?: string
          confidence?: number | null
          context?: string | null
          created_at?: string
          entity_type?: string
          id?: string
          mitre_id?: string | null
          name?: string
          report_id?: string | null
          source_modality?: string
          stix_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kg_entities_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "threat_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      kg_hyperedges: {
        Row: {
          confidence: number
          created_at: string
          domain: string
          evidence: string | null
          hyperedge_id: string
          id: string
          inferred_participants: string[]
          node_ids: string[]
          pathway: string
          qualifiers: NonNullable<Json>
          relation_type: string
          report_id: string | null
          roles: NonNullable<Json>
          source_passage: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number
          created_at?: string
          domain?: string
          evidence?: string | null
          hyperedge_id: string
          id?: string
          inferred_participants?: string[]
          node_ids: string[]
          pathway?: string
          qualifiers?: NonNullable<Json>
          relation_type: string
          report_id?: string | null
          roles?: NonNullable<Json>
          source_passage?: string | null
        }
        Update: {
          confidence?: number
          created_at?: string
          domain?: string
          evidence?: string | null
          hyperedge_id?: string
          id?: string
          inferred_participants?: string[]
          node_ids?: string[]
          pathway?: string
          qualifiers?: NonNullable<Json>
          relation_type?: string
          report_id?: string | null
          roles?: NonNullable<Json>
          source_passage?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kg_hyperedges_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "threat_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      kg_pathway_runs: {
        Row: {
          bench_scores: NonNullable<Json>
          conflicts_count: number
          created_at: string
          credibility_score: number | null
          hyperedges_count: number
          id: string
          latency_ms: number | null
          notes: string | null
          pathway: string
          report_id: string | null
          source_label: string
          triples_count: number
        }
        ComputedFields: never
        Insert: {
          bench_scores?: NonNullable<Json>
          conflicts_count?: number
          created_at?: string
          credibility_score?: number | null
          hyperedges_count?: number
          id?: string
          latency_ms?: number | null
          notes?: string | null
          pathway: string
          report_id?: string | null
          source_label: string
          triples_count?: number
        }
        Update: {
          bench_scores?: NonNullable<Json>
          conflicts_count?: number
          created_at?: string
          credibility_score?: number | null
          hyperedges_count?: number
          id?: string
          latency_ms?: number | null
          notes?: string | null
          pathway?: string
          report_id?: string | null
          source_label?: string
          triples_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "kg_pathway_runs_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "threat_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      kg_relations: {
        Row: {
          confidence: number | null
          created_at: string
          edge_type: string | null
          evidence: string | null
          id: string
          relation: string
          report_id: string | null
          source_canonical: string
          source_name: string
          target_canonical: string
          target_name: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string
          edge_type?: string | null
          evidence?: string | null
          id?: string
          relation: string
          report_id?: string | null
          source_canonical: string
          source_name: string
          target_canonical: string
          target_name: string
        }
        Update: {
          confidence?: number | null
          created_at?: string
          edge_type?: string | null
          evidence?: string | null
          id?: string
          relation?: string
          report_id?: string | null
          source_canonical?: string
          source_name?: string
          target_canonical?: string
          target_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "kg_relations_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "threat_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      kg_rule_replays: {
        Row: {
          created_at: string
          diff: NonNullable<Json>
          id: string
          matched: boolean
          original_rule_set_version: string | null
          original_violation_count: number
          replay_rule_set_version: string
          replay_violation_count: number
          report_id: string | null
          source_label: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diff?: NonNullable<Json>
          id?: string
          matched?: boolean
          original_rule_set_version?: string | null
          original_violation_count?: number
          replay_rule_set_version: string
          replay_violation_count?: number
          report_id?: string | null
          source_label: string
        }
        Update: {
          created_at?: string
          diff?: NonNullable<Json>
          id?: string
          matched?: boolean
          original_rule_set_version?: string | null
          original_violation_count?: number
          replay_rule_set_version?: string
          replay_violation_count?: number
          report_id?: string | null
          source_label?: string
        }
        Relationships: [
          {
            foreignKeyName: "kg_rule_replays_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "threat_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      kg_rule_sets: {
        Row: {
          created_at: string
          id: string
          kernel_version: string
          notes: string | null
          rules: NonNullable<Json>
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kernel_version: string
          notes?: string | null
          rules?: NonNullable<Json>
          version: string
        }
        Update: {
          created_at?: string
          id?: string
          kernel_version?: string
          notes?: string | null
          rules?: NonNullable<Json>
          version?: string
        }
        Relationships: []
      }
      monitoring_events: {
        Row: {
          category: string
          created_at: string
          detail: string | null
          event_type: string
          id: string
          metadata: Json | null
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          detail?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          title: string
        }
        Update: {
          category?: string
          created_at?: string
          detail?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          title?: string
        }
        Relationships: []
      }
      pipeline_perf_events: {
        Row: {
          created_at: string
          domain: string | null
          id: string
          input_chars: number | null
          input_tokens: number | null
          metadata: Json | null
          output_tokens: number | null
          pathway: string
          run_id: string | null
          sample_id: string | null
          stage: string
          wall_ms: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain?: string | null
          id?: string
          input_chars?: number | null
          input_tokens?: number | null
          metadata?: Json | null
          output_tokens?: number | null
          pathway: string
          run_id?: string | null
          sample_id?: string | null
          stage: string
          wall_ms: number
        }
        Update: {
          created_at?: string
          domain?: string | null
          id?: string
          input_chars?: number | null
          input_tokens?: number | null
          metadata?: Json | null
          output_tokens?: number | null
          pathway?: string
          run_id?: string | null
          sample_id?: string | null
          stage?: string
          wall_ms?: number
        }
        Relationships: []
      }
      threat_reports: {
        Row: {
          created_at: string
          embedding: string | null
          extraction_payload: Json | null
          id: string
          source_text: string
          source_type: string | null
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          embedding?: string | null
          extraction_payload?: Json | null
          id?: string
          source_text: string
          source_type?: string | null
          summary?: string | null
        }
        Update: {
          created_at?: string
          embedding?: string | null
          extraction_payload?: Json | null
          id?: string
          source_text?: string
          source_type?: string | null
          summary?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      fetch_subgraph: {
        Args: { entity_names: string[]; max_hops?: number }
        Returns: Json
      }
      match_threat_reports: {
        Args: {
          match_count?: number
          query_embedding: string
          similarity_threshold?: number
        }
        Returns: {
          created_at: string
          id: string
          similarity: number
          source_text: string
          summary: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
