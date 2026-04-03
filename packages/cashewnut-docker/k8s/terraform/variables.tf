######################
# Required Variables #
######################
variable "cashewnutcrm_pgdb_admin_password" {
  type        = string
  description = "CashewnutCRM password for postgres database."
  sensitive   = true
}

variable "cashewnutcrm_app_hostname" {
  type        = string
  description = "The protocol, DNS fully qualified hostname, and port used to access CashewnutCRM in your environment. Ex: https://crm.example.com:443"
}

######################
# Optional Variables #
######################
variable "cashewnutcrm_app_name" {
  type        = string
  default     = "cashewnutcrm"
  description = "A friendly name prefix to use for every component deployed."
}

variable "cashewnutcrm_server_image" {
  type        = string
  default     = "cashewnutcrm/cashewnut:latest"
  description = "CashewnutCRM server image for the server deployment. This defaults to latest. This value is also used for the workers image."
}

variable "cashewnutcrm_db_image" {
  type        = string
  default     = "cashewnutcrm/cashewnut-postgres-spilo:latest"
  description = "CashewnutCRM image for database deployment. This defaults to latest."
}

variable "cashewnutcrm_server_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the CashewnutCRM server deployment. This defaults to 1."
}

variable "cashewnutcrm_worker_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the CashewnutCRM worker deployment. This defaults to 1."
}

variable "cashewnutcrm_db_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the CashewnutCRM database deployment. This defaults to 1."
}

variable "cashewnutcrm_server_data_mount_path" {
  type        = string
  default     = "/app/packages/cashewnut-server/.local-storage"
  description = "CashewnutCRM mount path for servers application data. Defaults to '/app/packages/cashewnut-server/.local-storage'."
}

variable "cashewnutcrm_db_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "cashewnutcrm_server_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "cashewnutcrm_db_pv_capacity" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity provisioned for database persistent volume."
}

variable "cashewnutcrm_db_pvc_requests" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity reservation for database persistent volume claim."
}

variable "cashewnutcrm_server_pv_capacity" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity provisioned for server persistent volume."
}

variable "cashewnutcrm_server_pvc_requests" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity reservation for server persistent volume claim."
}

variable "cashewnutcrm_namespace" {
  type        = string
  default     = "cashewnutcrm"
  description = "Namespace for all CashewnutCRM resources"
}

variable "cashewnutcrm_redis_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the CashewnutCRM Redis deployment. This defaults to 1."
}

variable "cashewnutcrm_redis_image" {
  type        = string
  default     = "redis/redis-stack-server:latest"
  description = "CashewnutCRM image for Redis deployment. This defaults to latest."
}

variable "cashewnutcrm_docker_data_mount_path" {
  type        = string
  default     = "/app/docker-data"
  description = "CashewnutCRM mount path for servers application data. Defaults to '/app/docker-data'."
}

variable "cashewnutcrm_docker_data_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "cashewnutcrm_docker_data_pv_capacity" {
  type        = string
  default     = "100Mi"
  description = "Storage capacity provisioned for server persistent volume."
}

variable "cashewnutcrm_docker_data_pvc_requests" {
  type        = string
  default     = "100Mi"
  description = "Storage capacity reservation for server persistent volume claim."
}
