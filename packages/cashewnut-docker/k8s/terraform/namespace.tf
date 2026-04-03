resource "kubernetes_namespace" "cashewnutcrm" {
  metadata {
    annotations = {
      name = var.cashewnutcrm_namespace
    }

    name = var.cashewnutcrm_namespace
  }
}
