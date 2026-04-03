resource "kubernetes_persistent_volume" "server" {
  metadata {
    name = "${var.cashewnutcrm_app_name}-server-pv"
  }
  spec {
    storage_class_name = "default"
    capacity = {
      storage = var.cashewnutcrm_server_pv_capacity
    }
    access_modes = ["ReadWriteOnce"]
    # refer to Terraform Docs for your specific implementation requirements
    # https://registry.terraform.io/providers/hashicorp/kubernetes/latest/docs/resources/persistent_volume
    persistent_volume_source {
      local {
        path = var.cashewnutcrm_server_pv_path
      }
    }
  }
}
