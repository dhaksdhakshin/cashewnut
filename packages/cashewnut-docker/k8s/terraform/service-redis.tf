resource "kubernetes_service" "cashewnutcrm_redis" {
  metadata {
    name      = "${var.cashewnutcrm_app_name}-redis"
    namespace = kubernetes_namespace.cashewnutcrm.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.cashewnutcrm_app_name}-redis"
    }
    session_affinity = "ClientIP"
    port {
      port        = 6379
      target_port = 6379
    }

    type = "ClusterIP"
  }
}
