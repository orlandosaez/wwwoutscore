echo "Switching to branch *master";
git checkout master

echo "Bulding app";
npm run build

echo "Deploying files on server .."
scp -r build/* root@104.225.216.172:/var/www/outscore.com

echo "done";