cd crew && here=$PWD && work=$(mktemp -d) && cd $work
cat > main.tf <<'END'
variable "zone" { default = "a" }
resource "terraform_data" "orders_database" {
  input            = { engine = "postgres", size = 100 }
  triggers_replace = var.zone
}
resource "terraform_data" "web" {
  input = { replicas = 2 }
}
END
tofu init > /dev/null && tofu apply -auto-approve > /dev/null

export CREW_DATA=$(mktemp -d) CREW_ANSWERS=$(mktemp -d)
export CREW_ENGINE=stand-in
cat > $CREW_ANSWERS/answers.json <<'END'
[{ "value": { "summary": "Moving zone would delete the orders.",
  "resources": [{
    "address": "terraform_data.orders_database",
    "why": "The zone cannot be changed in place." }] } }]
END
guard() { bun $here/agents/guard/main.ts "$@" || true; }

echo "=== Somebody changes the zone"
tofu plan -var zone=b -out zone.plan > /dev/null
guard review zone.plan

echo && echo "=== Somebody adds a replica"
sed -i 's/replicas = 2/replicas = 3/' main.tf
tofu plan -out web.plan > /dev/null
guard review web.plan | tee out | sed -E 's/[0-9a-f]{12}/ID/'
id=$(tail -n 1 out | grep -o '[0-9a-f]*$')

echo && echo "=== Another plan is applied first"
tofu apply -auto-approve -var zone=c > /dev/null
guard apply $id 2>&1 | grep -o 'plan is stale' | head -n 1
