resource "kubernetes_service" "cashewnutcrm_db" {
  metadata {
    name      = "${var.cashewnutcrm_app_name}-db"
    namespace = kubernetes_namespace.cashewnutcrm.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.cashewnutcrm_app_name}-db"
    }
    session_affinity = "ClientIP"
    port {
      port        = 5432
      target_port = 5432
    }

    type = "ClusterIP"
  }
}
