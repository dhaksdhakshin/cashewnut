resource "kubernetes_deployment" "cashewnutcrm_redis" {
  metadata {
    name      = "${var.cashewnutcrm_app_name}-redis"
    namespace = kubernetes_namespace.cashewnutcrm.metadata.0.name

    labels = {
      app = "${var.cashewnutcrm_app_name}-redis"
    }
  }

  spec {
    replicas = var.cashewnutcrm_redis_replicas
    selector {
      match_labels = {
        app = "${var.cashewnutcrm_app_name}-redis"
      }
    }

    strategy {
      type = "RollingUpdate"
      rolling_update {
        max_surge       = "1"
        max_unavailable = "1"
      }
    }

    template {
      metadata {
        labels = {
          app = "${var.cashewnutcrm_app_name}-redis"
        }
      }

      spec {
        container {
          image = var.cashewnutcrm_redis_image
          name  = "redis"

          port {
            container_port = 6379
            protocol       = "TCP"
          }

          resources {
            requests = {
              cpu    = "250m"
              memory = "1024Mi"
            }
            limits = {
              cpu    = "500m"
              memory = "2048Mi"
            }
          }
        }
        dns_policy     = "ClusterFirst"
        restart_policy = "Always"
      }
    }
  }
}
