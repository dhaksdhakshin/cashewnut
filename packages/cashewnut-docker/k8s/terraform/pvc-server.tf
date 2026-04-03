resource "kubernetes_persistent_volume_claim" "server" {
  metadata {
    name      = "${var.cashewnutcrm_app_name}-server-pvc"
    namespace = kubernetes_namespace.cashewnutcrm.metadata.0.name
  }
  spec {
    access_modes = ["ReadWriteOnce"]
    resources {
      requests = {
        storage = var.cashewnutcrm_server_pvc_requests
      }
    }
    volume_name = kubernetes_persistent_volume.server.metadata.0.name
  }
}
