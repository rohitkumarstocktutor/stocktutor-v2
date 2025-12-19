result=$(depcheck)

unused_deps=$(echo "$result" | grep "Unused dependencies" -A 100 | grep -v "Unused devDependencies" | grep -o '\* .*' | cut -d ' ' -f 2)
unused_dev_deps=$(echo "$result" | grep "Unused devDependencies" -A 100 | grep -o '\* .*' | cut -d ' ' -f 2)

for dep in $unused_deps; do
  echo "Uninstalling $dep..."
  yarn remove $dep
done

for dep in $unused_dev_deps; do
  echo "Uninstalling $dep..."
  yarn remove $dep --dev
done

echo "Unused dependencies have been removed."