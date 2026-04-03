#!/bin/sh

echo "Injecting runtime environment variables into index.html..."

CONFIG_BLOCK=$(cat << EOF
    <script id="cashewnut-env-config">
      window._env_ = {
        REACT_APP_SERVER_BASE_URL: "$REACT_APP_SERVER_BASE_URL"
      };
    </script>
    <!-- END: Cashewnut Config -->
EOF
)
# Use sed to replace the config block in index.html
# Using pattern space to match across multiple lines
echo "$CONFIG_BLOCK" | sed -i.bak '
  /<!-- BEGIN: Cashewnut Config -->/,/<!-- END: Cashewnut Config -->/{
    /<!-- BEGIN: Cashewnut Config -->/!{
      /<!-- END: Cashewnut Config -->/!d
    }
    /<!-- BEGIN: Cashewnut Config -->/r /dev/stdin
    /<!-- END: Cashewnut Config -->/d
  }
' build/index.html
rm -f build/index.html.bak
