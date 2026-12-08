### OpenShift demo

#### Generate package-lock.json locally (recommended)

```sh
npm install
```

#### Build the image locally
```sh
podman build -t myapp:latest .
```

#### Log in to the OpenShift internal registry
```sh
oc login <your-api-url>   # if not already logged in
oc project demo-app
```

#### Expose the registry with a default route (once per cluster)
```sh
oc patch configs.imageregistry.operator.openshift.io/cluster \
  --type merge -p '{"spec":{"defaultRoute":true}}'
```

#### Then get the route:
```sh
oc get route default-route -n openshift-image-registry
```

#### Then log in to the registry using your current user token.
```sh
# Get token
TOKEN=$(oc whoami -t)

# Login from Docker
podaman login \
  -u kubeadmin \
  -p "$TOKEN" \
  default-route-openshift-image-registry.apps-crc.testing

```

#### Tag and push using the route host + project name
```sh
# Tag for OpenShift registry
podman tag localhost/myapp:latest default-route-openshift-image-registry.apps-crc.testing/demo-app/myapp:latest


# Push
podman push default-route-openshift-image-registry.apps-crc.testing/demo-app/myapp:latest

```

#### Podman TLS issue:
```sh
# Extract the router CA cert
oc extract secret/router-ca --keys=tls.crt -n openshift-ingress-operator

# Create Podman certs directory for your registry route
sudo mkdir -p /etc/containers/certs.d/default-route-openshift-image-registry.apps-crc.testing

# Copy the CA cert there
sudo cp tls.crt /etc/containers/certs.d/default-route-openshift-image-registry.apps-crc.testing/ca.crt

# Fix permissions so non-root Podman can read cert
sudo chmod 644 /etc/containers/certs.d/default-route-openshift-image-registry.apps-crc.testing/ca.crt

# Clean up
rm tls.crt

# Login again
podman login -u kubeadmin -p "$(oc whoami -t)" \
  default-route-openshift-image-registry.apps-crc.testing

# Push your image
podman push default-route-openshift-image-registry.apps-crc.testing/demo-app/myapp:latest
```

#### After push:
```sh
oc get is -n demo-app
oc describe is myapp -n demo-app
```