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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      acoes: {
        Row: {
          action_type: string | null
          avaliacao_impacto: number | null
          avaliacao_impacto_link: string | null
          avaliacao_satisfacao: number | null
          avaliacao_satisfacao_link: string | null
          conteudo_pagina_inscricao: Json | null
          cover_position: string
          cover_scale: number
          cover_url: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          email_responsavel: string | null
          end_date: string | null
          entity_id: string | null
          formato: string | null
          fotos_link: string | null
          id: string
          localizacao: string | null
          max_capacity: number | null
          min_capacity: number | null
          notion_id: string | null
          pais: string | null
          produto: string | null
          produto_id: string | null
          program_id: string | null
          projeto: string | null
          registration_status: string | null
          required_fields: Json | null
          start_date: string | null
          status: string
          title: string | null
          visibilidade: string
        }
        ComputedFields: never
        Insert: {
          action_type?: string | null
          avaliacao_impacto?: number | null
          avaliacao_impacto_link?: string | null
          avaliacao_satisfacao?: number | null
          avaliacao_satisfacao_link?: string | null
          conteudo_pagina_inscricao?: Json | null
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          email_responsavel?: string | null
          end_date?: string | null
          entity_id?: string | null
          formato?: string | null
          fotos_link?: string | null
          id?: string
          localizacao?: string | null
          max_capacity?: number | null
          min_capacity?: number | null
          notion_id?: string | null
          pais?: string | null
          produto?: string | null
          produto_id?: string | null
          program_id?: string | null
          projeto?: string | null
          registration_status?: string | null
          required_fields?: Json | null
          start_date?: string | null
          status?: string
          title?: string | null
          visibilidade?: string
        }
        Update: {
          action_type?: string | null
          avaliacao_impacto?: number | null
          avaliacao_impacto_link?: string | null
          avaliacao_satisfacao?: number | null
          avaliacao_satisfacao_link?: string | null
          conteudo_pagina_inscricao?: Json | null
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          email_responsavel?: string | null
          end_date?: string | null
          entity_id?: string | null
          formato?: string | null
          fotos_link?: string | null
          id?: string
          localizacao?: string | null
          max_capacity?: number | null
          min_capacity?: number | null
          notion_id?: string | null
          pais?: string | null
          produto?: string | null
          produto_id?: string | null
          program_id?: string | null
          projeto?: string | null
          registration_status?: string | null
          required_fields?: Json | null
          start_date?: string | null
          status?: string
          title?: string | null
          visibilidade?: string
        }
        Relationships: [
          {
            foreignKeyName: "acoes_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_actions_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entidades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_actions_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programas"
            referencedColumns: ["id"]
          },
        ]
      }
      acoes_projetos: {
        Row: {
          action_id: string
          created_at: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          action_id: string
          created_at?: string
          project_id: string
        }
        Update: {
          action_id?: string
          created_at?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "acoes_projetos_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acoes_projetos_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acoes_projetos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projetos"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          abstract_en: string
          abstract_pt: string
          affiliations: string[]
          authors: string[]
          conclusion_en: string
          conclusion_pt: string
          created_at: string
          id: number
          impact_area_en: string
          impact_area_pt: string
          instruments_en: string[]
          instruments_pt: string[]
          issue: number
          key_findings_en: string[]
          key_findings_pt: string[]
          language: string
          limitations_en: string
          limitations_pt: string
          main_results_en: string
          main_results_pt: string
          methodology_detail_en: string
          methodology_detail_pt: string
          methodology_en: string
          methodology_pt: string
          objectives_en: string[]
          objectives_pt: string[]
          pages: string
          recommendations_en: string
          recommendations_pt: string
          references: string[]
          result_type: string
          sample_detail_en: string
          sample_detail_pt: string
          sample_type_en: string
          sample_type_pt: string
          subtitle_en: string
          subtitle_pt: string
          tags_en: string[]
          tags_pt: string[]
          title_en: string
          title_pt: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          abstract_en?: string
          abstract_pt?: string
          affiliations?: string[]
          authors?: string[]
          conclusion_en?: string
          conclusion_pt?: string
          created_at?: string
          id: number
          impact_area_en?: string
          impact_area_pt?: string
          instruments_en?: string[]
          instruments_pt?: string[]
          issue: number
          key_findings_en?: string[]
          key_findings_pt?: string[]
          language: string
          limitations_en?: string
          limitations_pt?: string
          main_results_en?: string
          main_results_pt?: string
          methodology_detail_en?: string
          methodology_detail_pt?: string
          methodology_en?: string
          methodology_pt?: string
          objectives_en?: string[]
          objectives_pt?: string[]
          pages?: string
          recommendations_en?: string
          recommendations_pt?: string
          references?: string[]
          result_type: string
          sample_detail_en?: string
          sample_detail_pt?: string
          sample_type_en?: string
          sample_type_pt?: string
          subtitle_en?: string
          subtitle_pt?: string
          tags_en?: string[]
          tags_pt?: string[]
          title_en?: string
          title_pt?: string
          updated_at?: string
          year: number
        }
        Update: {
          abstract_en?: string
          abstract_pt?: string
          affiliations?: string[]
          authors?: string[]
          conclusion_en?: string
          conclusion_pt?: string
          created_at?: string
          id?: number
          impact_area_en?: string
          impact_area_pt?: string
          instruments_en?: string[]
          instruments_pt?: string[]
          issue?: number
          key_findings_en?: string[]
          key_findings_pt?: string[]
          language?: string
          limitations_en?: string
          limitations_pt?: string
          main_results_en?: string
          main_results_pt?: string
          methodology_detail_en?: string
          methodology_detail_pt?: string
          methodology_en?: string
          methodology_pt?: string
          objectives_en?: string[]
          objectives_pt?: string[]
          pages?: string
          recommendations_en?: string
          recommendations_pt?: string
          references?: string[]
          result_type?: string
          sample_detail_en?: string
          sample_detail_pt?: string
          sample_type_en?: string
          sample_type_pt?: string
          subtitle_en?: string
          subtitle_pt?: string
          tags_en?: string[]
          tags_pt?: string[]
          title_en?: string
          title_pt?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      avaliacao_modelos: {
        Row: {
          created_at: string
          descricao: string | null
          id: string
          nome: string
          perguntas: NonNullable<Json>
          sort_order: number
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          perguntas?: NonNullable<Json>
          sort_order?: number
          tipo?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          perguntas?: NonNullable<Json>
          sort_order?: number
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      avaliacao_modelos_produtos: {
        Row: {
          created_at: string
          modelo_id: string
          produto_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          modelo_id: string
          produto_id: string
        }
        Update: {
          created_at?: string
          modelo_id?: string
          produto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "avaliacao_modelos_produtos_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "avaliacao_modelos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avaliacao_modelos_produtos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      avaliacao_respostas: {
        Row: {
          avaliacao_id: string
          created_at: string
          id: string
          respostas: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          avaliacao_id: string
          created_at?: string
          id?: string
          respostas?: NonNullable<Json>
        }
        Update: {
          avaliacao_id?: string
          created_at?: string
          id?: string
          respostas?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "avaliacao_respostas_avaliacao_id_fkey"
            columns: ["avaliacao_id"]
            isOneToOne: false
            referencedRelation: "avaliacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      avaliacoes: {
        Row: {
          aberta: boolean
          acao_id: string
          created_at: string
          id: string
          modelo_id: string | null
          perguntas: NonNullable<Json>
          tipo: string
          titulo: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aberta?: boolean
          acao_id: string
          created_at?: string
          id?: string
          modelo_id?: string | null
          perguntas?: NonNullable<Json>
          tipo?: string
          titulo: string
          token?: string
          updated_at?: string
        }
        Update: {
          aberta?: boolean
          acao_id?: string
          created_at?: string
          id?: string
          modelo_id?: string | null
          perguntas?: NonNullable<Json>
          tipo?: string
          titulo?: string
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "avaliacoes_acao_id_fkey"
            columns: ["acao_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avaliacoes_acao_id_fkey"
            columns: ["acao_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avaliacoes_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "avaliacao_modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      badge_excecoes: {
        Row: {
          badge_id: string
          criado_em: string
          criado_por: string | null
          etapa: string
          id: string
          motivo: string
          program_id: string | null
          retirado_em: string | null
          retirado_por: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          criado_em?: string
          criado_por?: string | null
          etapa: string
          id?: string
          motivo: string
          program_id?: string | null
          retirado_em?: string | null
          retirado_por?: string | null
          user_id: string
        }
        Update: {
          badge_id?: string
          criado_em?: string
          criado_por?: string | null
          etapa?: string
          id?: string
          motivo?: string
          program_id?: string | null
          retirado_em?: string | null
          retirado_por?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "badge_excecoes_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "badge_excecoes_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programas"
            referencedColumns: ["id"]
          },
        ]
      }
      badge_role_auto_grant: {
        Row: {
          badge_id: string
          created_at: string
          created_by: string | null
          id: string
          role_name: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          role_name: string
        }
        Update: {
          badge_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          role_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "badge_role_auto_grant_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      badges: {
        Row: {
          cluster_id: string
          cover_position: string
          cover_scale: number
          cover_url: string | null
          created_at: string | null
          description: string | null
          id: string
          kind: string
          title: string
          validity_fixed_date: string | null
          validity_type: string
          validity_years: number | null
        }
        ComputedFields: never
        Insert: {
          cluster_id: string
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          kind?: string
          title: string
          validity_fixed_date?: string | null
          validity_type?: string
          validity_years?: number | null
        }
        Update: {
          cluster_id?: string
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          kind?: string
          title?: string
          validity_fixed_date?: string | null
          validity_type?: string
          validity_years?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "badges_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "clusters"
            referencedColumns: ["id"]
          },
        ]
      }
      biblioteca_categorias: {
        Row: {
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      certificados_elearning: {
        Row: {
          codigo: string
          curso_id: string
          curso_titulo: string
          data_fim: string | null
          data_inicio: string | null
          emitido_em: string
          horas: number | null
          id: string
          inscricao_id: string
          modalidade: string | null
          nome: string
          revogado: boolean
          storage_path: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          curso_id: string
          curso_titulo: string
          data_fim?: string | null
          data_inicio?: string | null
          emitido_em?: string
          horas?: number | null
          id?: string
          inscricao_id: string
          modalidade?: string | null
          nome: string
          revogado?: boolean
          storage_path?: string | null
          user_id: string
        }
        Update: {
          codigo?: string
          curso_id?: string
          curso_titulo?: string
          data_fim?: string | null
          data_inicio?: string | null
          emitido_em?: string
          horas?: number | null
          id?: string
          inscricao_id?: string
          modalidade?: string | null
          nome?: string
          revogado?: boolean
          storage_path?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificados_elearning_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificados_elearning_inscricao_id_fkey"
            columns: ["inscricao_id"]
            isOneToOne: true
            referencedRelation: "cursos_inscricoes"
            referencedColumns: ["id"]
          },
        ]
      }
      cluster_covers: {
        Row: {
          cluster_name: string
          cover_position: string
          cover_scale: number
          cover_url: string | null
          description: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          cluster_name: string
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          description?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cluster_name?: string
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          description?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      clusters: {
        Row: {
          cover_position: string
          cover_scale: number
          cover_url: string | null
          created_at: string
          description: string | null
          final_badge_id: string | null
          formando_badge_id: string | null
          id: string
          info_pdf_url: string | null
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string
          description?: string | null
          final_badge_id?: string | null
          formando_badge_id?: string | null
          id?: string
          info_pdf_url?: string | null
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string
          description?: string | null
          final_badge_id?: string | null
          formando_badge_id?: string | null
          id?: string
          info_pdf_url?: string | null
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clusters_final_badge_id_fkey"
            columns: ["final_badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clusters_formando_badge_id_fkey"
            columns: ["formando_badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      config_privacidade_campos: {
        Row: {
          classification: string
          column_name: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          classification: string
          column_name: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          classification?: string
          column_name?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      convite_utilizacoes: {
        Row: {
          invite_id: string
          used_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          invite_id: string
          used_at?: string
          user_id: string
        }
        Update: {
          invite_id?: string
          used_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "convite_utilizacoes_invite_id_fkey"
            columns: ["invite_id"]
            isOneToOne: false
            referencedRelation: "convites"
            referencedColumns: ["id"]
          },
        ]
      }
      convites: {
        Row: {
          created_at: string
          created_by: string | null
          entity_id: string | null
          expires_at: string | null
          id: string
          is_active: boolean
          label: string | null
          max_uses: number | null
          roles: string[]
          token: string
          uses_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          entity_id?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          label?: string | null
          max_uses?: number | null
          roles: string[]
          token?: string
          uses_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          entity_id?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          label?: string | null
          max_uses?: number | null
          roles?: string[]
          token?: string
          uses_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "convites_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entidades"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos: {
        Row: {
          acreditacao_ref: string | null
          apresentacao: NonNullable<Json>
          badge_entrada_id: string | null
          badge_final_id: string | null
          badge_renovado_id: string | null
          cluster_id: string | null
          cover_position: string
          cover_scale: number
          cover_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          estado: string
          horas: number | null
          id: string
          modalidade: string
          nota_minima_quiz: number
          pct_minima_video: number
          program_id: string | null
          progressao_sequencial: boolean
          quiz_permite_repetir: boolean
          tem_certificado: boolean
          tipo: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acreditacao_ref?: string | null
          apresentacao?: NonNullable<Json>
          badge_entrada_id?: string | null
          badge_final_id?: string | null
          badge_renovado_id?: string | null
          cluster_id?: string | null
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          estado?: string
          horas?: number | null
          id?: string
          modalidade?: string
          nota_minima_quiz?: number
          pct_minima_video?: number
          program_id?: string | null
          progressao_sequencial?: boolean
          quiz_permite_repetir?: boolean
          tem_certificado?: boolean
          tipo?: string
          title: string
          updated_at?: string
        }
        Update: {
          acreditacao_ref?: string | null
          apresentacao?: NonNullable<Json>
          badge_entrada_id?: string | null
          badge_final_id?: string | null
          badge_renovado_id?: string | null
          cluster_id?: string | null
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          estado?: string
          horas?: number | null
          id?: string
          modalidade?: string
          nota_minima_quiz?: number
          pct_minima_video?: number
          program_id?: string | null
          progressao_sequencial?: boolean
          quiz_permite_repetir?: boolean
          tem_certificado?: boolean
          tipo?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cursos_badge_entrada_id_fkey"
            columns: ["badge_entrada_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_badge_final_id_fkey"
            columns: ["badge_final_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_badge_renovado_id_fkey"
            columns: ["badge_renovado_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "clusters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programas"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos_atividade: {
        Row: {
          created_at: string
          evento: string
          id: string
          inscricao_id: string | null
          passo_id: string | null
          payload: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evento: string
          id?: string
          inscricao_id?: string | null
          passo_id?: string | null
          payload?: Json | null
          user_id: string
        }
        Update: {
          created_at?: string
          evento?: string
          id?: string
          inscricao_id?: string | null
          passo_id?: string | null
          payload?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cursos_atividade_inscricao_id_fkey"
            columns: ["inscricao_id"]
            isOneToOne: false
            referencedRelation: "cursos_inscricoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_atividade_passo_id_fkey"
            columns: ["passo_id"]
            isOneToOne: false
            referencedRelation: "cursos_passos"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos_inscricoes: {
        Row: {
          concluido_em: string | null
          curso_id: string
          estado: string
          id: string
          iniciado_em: string | null
          inscrito_em: string
          turma_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          concluido_em?: string | null
          curso_id: string
          estado?: string
          id?: string
          iniciado_em?: string | null
          inscrito_em?: string
          turma_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          concluido_em?: string | null
          curso_id?: string
          estado?: string
          id?: string
          iniciado_em?: string | null
          inscrito_em?: string
          turma_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cursos_inscricoes_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_inscricoes_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "cursos_turmas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_inscricoes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos_modulos: {
        Row: {
          abertura_dias: number | null
          created_at: string
          curso_id: string
          description: string | null
          id: string
          pergunta_fundo: string | null
          sort_order: number
          tema_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abertura_dias?: number | null
          created_at?: string
          curso_id: string
          description?: string | null
          id?: string
          pergunta_fundo?: string | null
          sort_order?: number
          tema_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          abertura_dias?: number | null
          created_at?: string
          curso_id?: string
          description?: string | null
          id?: string
          pergunta_fundo?: string | null
          sort_order?: number
          tema_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cursos_modulos_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_modulos_tema_id_fkey"
            columns: ["tema_id"]
            isOneToOne: false
            referencedRelation: "temas_momentos"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos_notas: {
        Row: {
          created_at: string
          id: string
          passo_id: string
          texto: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          passo_id: string
          texto?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          passo_id?: string
          texto?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cursos_notas_passo_id_fkey"
            columns: ["passo_id"]
            isOneToOne: false
            referencedRelation: "cursos_passos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_notas_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos_passos: {
        Row: {
          conteudo: NonNullable<Json>
          created_at: string
          duracao_min: number | null
          id: string
          modulo_id: string
          obrigatorio: boolean
          sort_order: number
          tipo: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conteudo?: NonNullable<Json>
          created_at?: string
          duracao_min?: number | null
          id?: string
          modulo_id: string
          obrigatorio?: boolean
          sort_order?: number
          tipo: string
          title: string
          updated_at?: string
        }
        Update: {
          conteudo?: NonNullable<Json>
          created_at?: string
          duracao_min?: number | null
          id?: string
          modulo_id?: string
          obrigatorio?: boolean
          sort_order?: number
          tipo?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cursos_passos_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "cursos_modulos"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos_progresso: {
        Row: {
          comentario: string | null
          comentario_autor_id: string | null
          comentario_autor_nome: string | null
          comentario_em: string | null
          concluido_em: string | null
          estado: string
          id: string
          iniciado_em: string
          inscricao_id: string
          nota: number | null
          partilhada: boolean
          passo_id: string
          resposta: Json | null
          tentativas: number
          updated_at: string
          user_id: string
          video_pct: number
          video_posicao_s: number
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          comentario_autor_id?: string | null
          comentario_autor_nome?: string | null
          comentario_em?: string | null
          concluido_em?: string | null
          estado?: string
          id?: string
          iniciado_em?: string
          inscricao_id: string
          nota?: number | null
          partilhada?: boolean
          passo_id: string
          resposta?: Json | null
          tentativas?: number
          updated_at?: string
          user_id: string
          video_pct?: number
          video_posicao_s?: number
        }
        Update: {
          comentario?: string | null
          comentario_autor_id?: string | null
          comentario_autor_nome?: string | null
          comentario_em?: string | null
          concluido_em?: string | null
          estado?: string
          id?: string
          iniciado_em?: string
          inscricao_id?: string
          nota?: number | null
          partilhada?: boolean
          passo_id?: string
          resposta?: Json | null
          tentativas?: number
          updated_at?: string
          user_id?: string
          video_pct?: number
          video_posicao_s?: number
        }
        Relationships: [
          {
            foreignKeyName: "cursos_progresso_inscricao_id_fkey"
            columns: ["inscricao_id"]
            isOneToOne: false
            referencedRelation: "cursos_inscricoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_progresso_passo_id_fkey"
            columns: ["passo_id"]
            isOneToOne: false
            referencedRelation: "cursos_passos"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos_quiz_perguntas: {
        Row: {
          created_at: string
          enunciado: string
          id: string
          opcoes: NonNullable<Json>
          passo_id: string
          sort_order: number
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enunciado: string
          id?: string
          opcoes?: NonNullable<Json>
          passo_id: string
          sort_order?: number
          tipo?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enunciado?: string
          id?: string
          opcoes?: NonNullable<Json>
          passo_id?: string
          sort_order?: number
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cursos_quiz_perguntas_passo_id_fkey"
            columns: ["passo_id"]
            isOneToOne: false
            referencedRelation: "cursos_passos"
            referencedColumns: ["id"]
          },
        ]
      }
      cursos_turmas: {
        Row: {
          created_at: string
          curso_id: string
          data_fim: string | null
          data_inicio: string | null
          formador_id: string | null
          ftp_acao_id: string | null
          id: string
          inscricoes_abertas: boolean
          nome: string
          updated_at: string
          vagas: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curso_id: string
          data_fim?: string | null
          data_inicio?: string | null
          formador_id?: string | null
          ftp_acao_id?: string | null
          id?: string
          inscricoes_abertas?: boolean
          nome: string
          updated_at?: string
          vagas?: number | null
        }
        Update: {
          created_at?: string
          curso_id?: string
          data_fim?: string | null
          data_inicio?: string | null
          formador_id?: string | null
          ftp_acao_id?: string | null
          id?: string
          inscricoes_abertas?: boolean
          nome?: string
          updated_at?: string
          vagas?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cursos_turmas_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_turmas_formador_id_fkey"
            columns: ["formador_id"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_turmas_ftp_acao_id_fkey"
            columns: ["ftp_acao_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cursos_turmas_ftp_acao_id_fkey"
            columns: ["ftp_acao_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_templates_custom: {
        Row: {
          body_html: string
          created_at: string
          kind: string
          subject: string
          template_key: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          body_html: string
          created_at?: string
          kind: string
          subject: string
          template_key: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          body_html?: string
          created_at?: string
          kind?: string
          subject?: string
          template_key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      entidades: {
        Row: {
          address: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          id: string
          locality: string | null
          name: string
          postal_code: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          id: string
          locality?: string | null
          name: string
          postal_code?: string | null
          status?: string | null
        }
        Update: {
          address?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          id?: string
          locality?: string | null
          name?: string
          postal_code?: string | null
          status?: string | null
        }
        Relationships: []
      }
      entidades_programas: {
        Row: {
          created_at: string | null
          created_by: string | null
          entity_id: string | null
          ftp_acao_id: string | null
          ftp_escolhida_em: string | null
          ftp_escolhida_por: string | null
          id: string
          invite_token: string | null
          is_active: boolean | null
          program_id: string | null
          project_notion_id: string | null
          status: string
          su_acao_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          entity_id?: string | null
          ftp_acao_id?: string | null
          ftp_escolhida_em?: string | null
          ftp_escolhida_por?: string | null
          id?: string
          invite_token?: string | null
          is_active?: boolean | null
          program_id?: string | null
          project_notion_id?: string | null
          status?: string
          su_acao_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          entity_id?: string | null
          ftp_acao_id?: string | null
          ftp_escolhida_em?: string | null
          ftp_escolhida_por?: string | null
          id?: string
          invite_token?: string | null
          is_active?: boolean | null
          program_id?: string | null
          project_notion_id?: string | null
          status?: string
          su_acao_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entidades_programas_ftp_acao_id_fkey"
            columns: ["ftp_acao_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entidades_programas_ftp_acao_id_fkey"
            columns: ["ftp_acao_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entidades_programas_su_acao_id_fkey"
            columns: ["su_acao_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entidades_programas_su_acao_id_fkey"
            columns: ["su_acao_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_cohorts_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entidades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_cohorts_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programas"
            referencedColumns: ["id"]
          },
        ]
      }
      entidades_projetos: {
        Row: {
          created_at: string
          data_fim: string | null
          data_inicio: string
          entity_id: string
          id: string
          is_active: boolean
          project_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          entity_id: string
          id?: string
          is_active?: boolean
          project_id: string
        }
        Update: {
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          entity_id?: string
          id?: string
          is_active?: boolean
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entidades_projetos_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entidades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entidades_projetos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projetos"
            referencedColumns: ["id"]
          },
        ]
      }
      entity_transfer_requests: {
        Row: {
          created_at: string
          current_owner_id: string | null
          decided_at: string | null
          decided_by: string | null
          decision_notes: string | null
          entity_id: string
          id: string
          requester_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_owner_id?: string | null
          decided_at?: string | null
          decided_by?: string | null
          decision_notes?: string | null
          entity_id: string
          id?: string
          requester_id: string
          status?: string
        }
        Update: {
          created_at?: string
          current_owner_id?: string | null
          decided_at?: string | null
          decided_by?: string | null
          decision_notes?: string | null
          entity_id?: string
          id?: string
          requester_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "entity_transfer_requests_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entidades"
            referencedColumns: ["id"]
          },
        ]
      }
      faqs: {
        Row: {
          answer: string
          category: string
          created_at: string
          id: string
          question: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          category?: string
          created_at?: string
          id?: string
          question: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer?: string
          category?: string
          created_at?: string
          id?: string
          question?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      formadores_acoes: {
        Row: {
          action_id: string
          certificate_sent: boolean
          certificate_sent_at: string | null
          certificate_url: string | null
          created_at: string
          id: string
          status: string
          tshirt_size: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_id: string
          certificate_sent?: boolean
          certificate_sent_at?: string | null
          certificate_url?: string | null
          created_at?: string
          id?: string
          status?: string
          tshirt_size?: string | null
          user_id: string
        }
        Update: {
          action_id?: string
          certificate_sent?: boolean
          certificate_sent_at?: string | null
          certificate_url?: string | null
          created_at?: string
          id?: string
          status?: string
          tshirt_size?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "formadores_acoes_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "formadores_acoes_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
        ]
      }
      ftp_alertas: {
        Row: {
          enviado_em: string
          ftp_acao_id: string
          id: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          enviado_em?: string
          ftp_acao_id: string
          id?: string
          tipo: string
          user_id: string
        }
        Update: {
          enviado_em?: string
          ftp_acao_id?: string
          id?: string
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ftp_alertas_ftp_acao_id_fkey"
            columns: ["ftp_acao_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ftp_alertas_ftp_acao_id_fkey"
            columns: ["ftp_acao_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
        ]
      }
      inscritos_acoes: {
        Row: {
          action_id: string | null
          additional_data: Json | null
          certificate_sent: boolean
          certificate_sent_at: string | null
          certificate_url: string | null
          id: string
          internal_notes: string | null
          invited_at: string | null
          status: string | null
          submitted_at: string | null
          tshirt_size: string | null
          user_id: string | null
          user_observations: string | null
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          additional_data?: Json | null
          certificate_sent?: boolean
          certificate_sent_at?: string | null
          certificate_url?: string | null
          id?: string
          internal_notes?: string | null
          invited_at?: string | null
          status?: string | null
          submitted_at?: string | null
          tshirt_size?: string | null
          user_id?: string | null
          user_observations?: string | null
        }
        Update: {
          action_id?: string | null
          additional_data?: Json | null
          certificate_sent?: boolean
          certificate_sent_at?: string | null
          certificate_url?: string | null
          id?: string
          internal_notes?: string | null
          invited_at?: string | null
          status?: string | null
          submitted_at?: string | null
          tshirt_size?: string | null
          user_id?: string | null
          user_observations?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
        ]
      }
      inscritos_programa: {
        Row: {
          cohort_id: string | null
          created_at: string | null
          ftc_prazo_extra_ate: string | null
          id: string
          is_formador: boolean
          status: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          cohort_id?: string | null
          created_at?: string | null
          ftc_prazo_extra_ate?: string | null
          id?: string
          is_formador?: boolean
          status?: string | null
          user_id?: string | null
        }
        Update: {
          cohort_id?: string | null
          created_at?: string | null
          ftc_prazo_extra_ate?: string | null
          id?: string
          is_formador?: boolean
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "program_enrollments_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "entidades_programas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_enrollments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
        ]
      }
      issues_meta: {
        Row: {
          issn: string
          issue: number
          pages: number
          total_articles: number
          year: number
        }
        ComputedFields: never
        Insert: {
          issn: string
          issue: number
          pages: number
          total_articles: number
          year: number
        }
        Update: {
          issn?: string
          issue?: number
          pages?: number
          total_articles?: number
          year?: number
        }
        Relationships: []
      }
      notificacoes: {
        Row: {
          created_at: string | null
          id: string
          link: string | null
          message: string
          read_at: string | null
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          link?: string | null
          message: string
          read_at?: string | null
          title: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          link?: string | null
          message?: string
          read_at?: string | null
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
        ]
      }
      paginas_avaliacao: {
        Row: {
          blocks: NonNullable<Json>
          cover_position: string
          cover_scale: number
          cover_url: string | null
          created_at: string
          id: string
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocks?: NonNullable<Json>
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string
          id?: string
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          blocks?: NonNullable<Json>
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string
          id?: string
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      paginas_conteudo: {
        Row: {
          content: NonNullable<Json>
          slug: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          slug: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content?: NonNullable<Json>
          slug?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      participantes_acoes: {
        Row: {
          action_id: string
          attendance_confirmed: boolean
          certificate_sent: boolean
          certificate_sent_at: string | null
          certificate_url: string | null
          created_at: string
          first_name: string
          id: string
          last_name: string
          tshirt_size: string
        }
        ComputedFields: never
        Insert: {
          action_id: string
          attendance_confirmed?: boolean
          certificate_sent?: boolean
          certificate_sent_at?: string | null
          certificate_url?: string | null
          created_at?: string
          first_name: string
          id?: string
          last_name: string
          tshirt_size: string
        }
        Update: {
          action_id?: string
          attendance_confirmed?: boolean
          certificate_sent?: boolean
          certificate_sent_at?: string | null
          certificate_url?: string | null
          created_at?: string
          first_name?: string
          id?: string
          last_name?: string
          tshirt_size?: string
        }
        Relationships: [
          {
            foreignKeyName: "participantes_acoes_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participantes_acoes_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
        ]
      }
      permissoes_roles: {
        Row: {
          created_at: string
          id: string
          resource_id: string
          role_name: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          resource_id: string
          role_name: string
          tipo: string
        }
        Update: {
          created_at?: string
          id?: string
          resource_id?: string
          role_name?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "permissoes_roles_role_name_fkey"
            columns: ["role_name"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["name"]
          },
        ]
      }
      plano_sessao_blocos: {
        Row: {
          created_at: string
          description: string | null
          duration_minutes: number | null
          id: string
          materials: string | null
          objetivos: string | null
          recurso_ids: string[]
          schedule: string | null
          sort_order: number
          tema_id: string
          tipo: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          materials?: string | null
          objetivos?: string | null
          recurso_ids?: string[]
          schedule?: string | null
          sort_order?: number
          tema_id: string
          tipo?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          materials?: string | null
          objetivos?: string | null
          recurso_ids?: string[]
          schedule?: string | null
          sort_order?: number
          tema_id?: string
          tipo?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plano_sessao_blocos_tema_id_fkey"
            columns: ["tema_id"]
            isOneToOne: false
            referencedRelation: "temas_momentos"
            referencedColumns: ["id"]
          },
        ]
      }
      produtos: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          sort_order: number
          tipo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          sort_order?: number
          tipo?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          sort_order?: number
          tipo?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      programas: {
        Row: {
          acreditacao: boolean
          aviso_fim_acesso_dias: number
          badge_final_id: string | null
          badge_inscricao_id: string | null
          badge_renovacao_id: string | null
          certificacao: boolean
          cluster: string | null
          cluster_id: string | null
          date_end: string | null
          date_start: string | null
          description: string | null
          email_contacto_ipav: string | null
          enrollment_open: boolean
          fim_acesso: string
          ftc_atraso_permitido: boolean
          ftc_curso_id: string | null
          ftp_dias_decisao: number
          id: string
          is_active: boolean | null
          last_synced_at: string | null
          max_capacity: number | null
          metadata: Json | null
          notion_id: string | null
          public_enroll_token: string | null
          renovacao_ativa: boolean
          required_fields: Json | null
          status: string
          su_badge_id: string | null
          sync_status: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          acreditacao?: boolean
          aviso_fim_acesso_dias?: number
          badge_final_id?: string | null
          badge_inscricao_id?: string | null
          badge_renovacao_id?: string | null
          certificacao?: boolean
          cluster?: string | null
          cluster_id?: string | null
          date_end?: string | null
          date_start?: string | null
          description?: string | null
          email_contacto_ipav?: string | null
          enrollment_open?: boolean
          fim_acesso?: string
          ftc_atraso_permitido?: boolean
          ftc_curso_id?: string | null
          ftp_dias_decisao?: number
          id?: string
          is_active?: boolean | null
          last_synced_at?: string | null
          max_capacity?: number | null
          metadata?: Json | null
          notion_id?: string | null
          public_enroll_token?: string | null
          renovacao_ativa?: boolean
          required_fields?: Json | null
          status?: string
          su_badge_id?: string | null
          sync_status?: string | null
          title?: string | null
        }
        Update: {
          acreditacao?: boolean
          aviso_fim_acesso_dias?: number
          badge_final_id?: string | null
          badge_inscricao_id?: string | null
          badge_renovacao_id?: string | null
          certificacao?: boolean
          cluster?: string | null
          cluster_id?: string | null
          date_end?: string | null
          date_start?: string | null
          description?: string | null
          email_contacto_ipav?: string | null
          enrollment_open?: boolean
          fim_acesso?: string
          ftc_atraso_permitido?: boolean
          ftc_curso_id?: string | null
          ftp_dias_decisao?: number
          id?: string
          is_active?: boolean | null
          last_synced_at?: string | null
          max_capacity?: number | null
          metadata?: Json | null
          notion_id?: string | null
          public_enroll_token?: string | null
          renovacao_ativa?: boolean
          required_fields?: Json | null
          status?: string
          su_badge_id?: string | null
          sync_status?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "programas_badge_final_id_fkey"
            columns: ["badge_final_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programas_badge_inscricao_id_fkey"
            columns: ["badge_inscricao_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programas_badge_renovacao_id_fkey"
            columns: ["badge_renovacao_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programas_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "clusters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programas_ftc_curso_id_fkey"
            columns: ["ftc_curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programas_su_badge_id_fkey"
            columns: ["su_badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      programas_produtos: {
        Row: {
          created_at: string
          produto_id: string
          program_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          produto_id: string
          program_id: string
        }
        Update: {
          created_at?: string
          produto_id?: string
          program_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "programas_produtos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programas_produtos_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programas"
            referencedColumns: ["id"]
          },
        ]
      }
      projetos: {
        Row: {
          created_at: string
          data_fim: string | null
          data_inicio: string | null
          description: string | null
          id: string
          inscricao_token: string | null
          plano: string | null
          plano_bloqueia: boolean
          status: Database["public"]["Enums"]["projeto_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          description?: string | null
          id?: string
          inscricao_token?: string | null
          plano?: string | null
          plano_bloqueia?: boolean
          status?: Database["public"]["Enums"]["projeto_status"]
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          description?: string | null
          id?: string
          inscricao_token?: string | null
          plano?: string | null
          plano_bloqueia?: boolean
          status?: Database["public"]["Enums"]["projeto_status"]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      publicacoes: {
        Row: {
          author: string | null
          categoria_id: string | null
          created_at: string
          id: string
          image_url: string | null
          is_ipav: boolean
          language: string | null
          link: string | null
          proposed_by: string | null
          status: string
          summary: string | null
          title: string
          updated_at: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          categoria_id?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_ipav?: boolean
          language?: string | null
          link?: string | null
          proposed_by?: string | null
          status?: string
          summary?: string | null
          title: string
          updated_at?: string
          year?: number | null
        }
        Update: {
          author?: string | null
          categoria_id?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_ipav?: boolean
          language?: string | null
          link?: string | null
          proposed_by?: string | null
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "publicacoes_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "biblioteca_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publicacoes_proposed_by_fkey"
            columns: ["proposed_by"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
        ]
      }
      recursos: {
        Row: {
          category_key: string | null
          cluster_id: string | null
          cover_position: string
          cover_scale: number
          cover_url: string | null
          created_at: string | null
          description: string | null
          file_url: string
          id: string
          objectives: string | null
          phase: string | null
          program_id: string | null
          resource_type: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category_key?: string | null
          cluster_id?: string | null
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string | null
          description?: string | null
          file_url: string
          id?: string
          objectives?: string | null
          phase?: string | null
          program_id?: string | null
          resource_type: string
          title: string
        }
        Update: {
          category_key?: string | null
          cluster_id?: string | null
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string | null
          description?: string | null
          file_url?: string
          id?: string
          objectives?: string | null
          phase?: string | null
          program_id?: string | null
          resource_type?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_resources_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recursos_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "clusters"
            referencedColumns: ["id"]
          },
        ]
      }
      registos_automacao: {
        Row: {
          action_performed: string | null
          created_at: string | null
          details: Json | null
          enrollment_id: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          action_performed?: string | null
          created_at?: string | null
          details?: Json | null
          enrollment_id?: string | null
          id?: string
        }
        Update: {
          action_performed?: string | null
          created_at?: string | null
          details?: Json | null
          enrollment_id?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_logs_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "inscritos_acoes"
            referencedColumns: ["id"]
          },
        ]
      }
      registos_sincronizacao: {
        Row: {
          created_at: string
          error_message: string | null
          event_type: string | null
          id: string
          notion_id: string | null
          payload: Json | null
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          event_type?: string | null
          id?: string
          notion_id?: string | null
          payload?: Json | null
          source?: string
          status?: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          event_type?: string | null
          id?: string
          notion_id?: string | null
          payload?: Json | null
          source?: string
          status?: string
        }
        Relationships: []
      }
      resource_categories: {
        Row: {
          color: string
          created_at: string
          key: string
          label: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          key: string
          label: string
          sort_order?: number
        }
        Update: {
          color?: string
          created_at?: string
          key?: string
          label?: string
          sort_order?: number
        }
        Relationships: []
      }
      resource_types: {
        Row: {
          color: string
          created_at: string
          key: string
          label: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          key: string
          label: string
          sort_order?: number
        }
        Update: {
          color?: string
          created_at?: string
          key?: string
          label?: string
          sort_order?: number
        }
        Relationships: []
      }
      roles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          is_system: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          is_system?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          is_system?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      semana_ubuntu_alunos: {
        Row: {
          acao_id: string | null
          cohort_id: string | null
          entity_id: string
          enviado_em: string
          enviado_por: string | null
          ficheiro_nome: string
          ficheiro_path: string
          id: string
        }
        ComputedFields: never
        Insert: {
          acao_id?: string | null
          cohort_id?: string | null
          entity_id: string
          enviado_em?: string
          enviado_por?: string | null
          ficheiro_nome: string
          ficheiro_path: string
          id?: string
        }
        Update: {
          acao_id?: string | null
          cohort_id?: string | null
          entity_id?: string
          enviado_em?: string
          enviado_por?: string | null
          ficheiro_nome?: string
          ficheiro_path?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "semana_ubuntu_alunos_acao_id_fkey"
            columns: ["acao_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "semana_ubuntu_alunos_acao_id_fkey"
            columns: ["acao_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "semana_ubuntu_alunos_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "entidades_programas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "semana_ubuntu_alunos_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entidades"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tema_recursos: {
        Row: {
          created_at: string
          recurso_id: string
          sort_order: number
          tema_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          recurso_id: string
          sort_order?: number
          tema_id: string
        }
        Update: {
          created_at?: string
          recurso_id?: string
          sort_order?: number
          tema_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tema_recursos_recurso_id_fkey"
            columns: ["recurso_id"]
            isOneToOne: false
            referencedRelation: "recursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tema_recursos_tema_id_fkey"
            columns: ["tema_id"]
            isOneToOne: false
            referencedRelation: "temas_momentos"
            referencedColumns: ["id"]
          },
        ]
      }
      temas_momentos: {
        Row: {
          bloco: string | null
          bloco_order: number
          cluster: string
          cluster_id: string | null
          context: string | null
          cover_position: string
          cover_scale: number
          cover_url: string | null
          created_at: string
          description: string | null
          hidden_sections: string[]
          id: string
          intro: string | null
          local: string | null
          objectives: string | null
          order_index: number
          orientacoes: string | null
          pilares: string | null
          processo_u: string | null
          ter_em_atencao: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bloco?: string | null
          bloco_order?: number
          cluster: string
          cluster_id?: string | null
          context?: string | null
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string
          description?: string | null
          hidden_sections?: string[]
          id?: string
          intro?: string | null
          local?: string | null
          objectives?: string | null
          order_index?: number
          orientacoes?: string | null
          pilares?: string | null
          processo_u?: string | null
          ter_em_atencao?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          bloco?: string | null
          bloco_order?: number
          cluster?: string
          cluster_id?: string | null
          context?: string | null
          cover_position?: string
          cover_scale?: number
          cover_url?: string | null
          created_at?: string
          description?: string | null
          hidden_sections?: string[]
          id?: string
          intro?: string | null
          local?: string | null
          objectives?: string | null
          order_index?: number
          orientacoes?: string | null
          pilares?: string | null
          processo_u?: string | null
          ter_em_atencao?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "temas_momentos_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "clusters"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          badge_id: string
          expires_at: string | null
          granted_at: string | null
          granted_by: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          expires_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          expires_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_badges_granted_by_fkey"
            columns: ["granted_by"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_badges_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          assigned_by: string | null
          created_at: string
          role_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string
          role_name: string
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string
          role_name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_role_name_fkey"
            columns: ["role_name"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["name"]
          },
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "utilizadores"
            referencedColumns: ["id"]
          },
        ]
      }
      utilizadores: {
        Row: {
          address: string | null
          address_cp3: string | null
          address_cp4: string | null
          birth_concelho: string | null
          birth_date: string | null
          cedula_profissional: string | null
          created_at: string | null
          data_consent: boolean | null
          education_level: string | null
          email: string | null
          entity_id: string | null
          first_names: string | null
          full_name: string | null
          gender: string | null
          grupo_recrutamento: string | null
          id: string
          id_doc_expiry: string | null
          id_doc_number: string | null
          id_doc_type: string | null
          is_active: boolean
          job_title: string | null
          last_names: string | null
          locality: string | null
          nationality_country: string | null
          nif: string | null
          origin_country: string | null
          passport_num: string | null
          phone: string | null
          residence_concelho: string | null
          role: string | null
          work_institution: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          address_cp3?: string | null
          address_cp4?: string | null
          birth_concelho?: string | null
          birth_date?: string | null
          cedula_profissional?: string | null
          created_at?: string | null
          data_consent?: boolean | null
          education_level?: string | null
          email?: string | null
          entity_id?: string | null
          first_names?: string | null
          full_name?: string | null
          gender?: string | null
          grupo_recrutamento?: string | null
          id: string
          id_doc_expiry?: string | null
          id_doc_number?: string | null
          id_doc_type?: string | null
          is_active?: boolean
          job_title?: string | null
          last_names?: string | null
          locality?: string | null
          nationality_country?: string | null
          nif?: string | null
          origin_country?: string | null
          passport_num?: string | null
          phone?: string | null
          residence_concelho?: string | null
          role?: string | null
          work_institution?: string | null
        }
        Update: {
          address?: string | null
          address_cp3?: string | null
          address_cp4?: string | null
          birth_concelho?: string | null
          birth_date?: string | null
          cedula_profissional?: string | null
          created_at?: string | null
          data_consent?: boolean | null
          education_level?: string | null
          email?: string | null
          entity_id?: string | null
          first_names?: string | null
          full_name?: string | null
          gender?: string | null
          grupo_recrutamento?: string | null
          id?: string
          id_doc_expiry?: string | null
          id_doc_number?: string | null
          id_doc_type?: string | null
          is_active?: boolean
          job_title?: string | null
          last_names?: string | null
          locality?: string | null
          nationality_country?: string | null
          nif?: string | null
          origin_country?: string | null
          passport_num?: string | null
          phone?: string | null
          residence_concelho?: string | null
          role?: string | null
          work_institution?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "utilizadores_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entidades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "utilizadores_role_fkey"
            columns: ["role"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["name"]
          },
        ]
      }
      utilizadores_projetos: {
        Row: {
          created_at: string
          created_by: string | null
          project_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          project_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          project_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "utilizadores_projetos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projetos"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      action_stats: {
        Row: {
          action_id: string | null
          confirmed_count: number | null
          waiting_list_count: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "enrollments_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "acoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "agenda_publica"
            referencedColumns: ["id"]
          },
        ]
      }
      agenda_publica: {
        Row: {
          data_fim: string | null
          data_inicio: string | null
          descricao: string | null
          formato: string | null
          id: string | null
          imagem_url: string | null
          inscricao_url: string | null
          local: string | null
          pais: string | null
          programa: string | null
          titulo: string | null
        }
        ComputedFields: never
        Insert: {
          data_fim?: string | null
          data_inicio?: string | null
          descricao?: string | null
          formato?: string | null
          id?: string | null
          imagem_url?: string | null
          inscricao_url?: never
          local?: string | null
          pais?: string | null
          programa?: never
          titulo?: string | null
        }
        Update: {
          data_fim?: string | null
          data_inicio?: string | null
          descricao?: string | null
          formato?: string | null
          id?: string | null
          imagem_url?: string | null
          inscricao_url?: never
          local?: string | null
          pais?: string | null
          programa?: never
          titulo?: string | null
        }
        Relationships: []
      }
      biblioteca_publica: {
        Row: {
          ano: number | null
          autor: string | null
          categoria: string | null
          id: string | null
          imagem_url: string | null
          link: string | null
          resumo: string | null
          titulo: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      numeros_publicos: {
        Row: {
          atualizado_em: string | null
          chave: string | null
          etiqueta: string | null
          valor: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      anonimizar_utilizador: { Args: { _user_id: string }; Returns: number }
      apply_invite_to_user: {
        Args: { _assigned_by?: string; _invite_token: string; _user_id: string }
        Returns: boolean
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      e_bloco_semana_ubuntu: { Args: { _bloco: string }; Returns: boolean }
      e_da_minha_organizacao: {
        Args: { _contacto: string; _user: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      fim_acesso_alertas: { Args: Record<PropertyKey, never>; Returns: number }
      fim_acesso_ftp: { Args: { _ftp: string; _mmdd: string }; Returns: string }
      ftp_alertas_diarios: { Args: Record<PropertyKey, never>; Returns: number }
      get_next_in_line: { Args: { target_action_id: string }; Returns: string }
      has_centro_recursos_access: {
        Args: { _user_id: string }
        Returns: boolean
      }
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_equipa: { Args: { _user_id: string }; Returns: boolean }
      list_utilizadores_columns: {
        Args: Record<PropertyKey, never>
        Returns: {
          column_name: string
          data_type: string
        }[]
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      recurso_bloqueado_semana_ubuntu: {
        Args: { _recurso_id: string; _user_id: string }
        Returns: boolean
      }
      user_can_access_cluster: {
        Args: { _cluster_id: string; _user_id: string }
        Returns: boolean
      }
      user_can_access_recurso: {
        Args: { _recurso_id: string; _user_id: string }
        Returns: boolean
      }
      user_can_access_tema: {
        Args: { _tema_id: string; _user_id: string }
        Returns: boolean
      }
      user_can_read_acao: {
        Args: { _action_id: string; _user_id: string }
        Returns: boolean
      }
      user_can_see_acao: {
        Args: { _action_id: string; _user_id: string }
        Returns: boolean
      }
      user_projetos_efetivos: {
        Args: { _user_id: string }
        Returns: {
          origem: string
          project_id: string
        }[]
      }
    }
    Enums: {
      projeto_status:
        | "planeado"
        | "em_curso"
        | "concluido"
        | "suspenso"
        | "possibilidade"
        | "em_arranque"
        | "em_contratualizacao"
        | "em_progresso"
        | "institucional"
        | "em_fecho"
        | "terminado"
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
    Enums: {
      projeto_status: [
        "planeado",
        "em_curso",
        "concluido",
        "suspenso",
        "possibilidade",
        "em_arranque",
        "em_contratualizacao",
        "em_progresso",
        "institucional",
        "em_fecho",
        "terminado",
      ],
    },
  },
} as const
