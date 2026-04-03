resource "kubernetes_service" "cashewnutcrm_server" {
  metadata {
    name      = "${var.cashewnutcrm_app_name}-server"
    namespace = kubernetes_namespace.cashewnutcrm.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.cashewnutcrm_app_name}-server"
    }
    session_affinity = "ClientIP"
    port {
      name        = "http-tcp"
      port        = 3000
      target_port = 3000
    }

    type = "ClusterIP"
  }
}
