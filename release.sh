#!/bin/bash
START_TIME=$(date +%s)


source ~/.nvm/nvm.sh
nvm -v
node -v
# nvm install 18.20.2
# node -v
yarn
yarn build
pm2 delete "nosachev"
pm2 start npm --name "nosachev" -- start -- -p 3001
echo 'Done'

END_TIME=$(date +%s)
difference=$(( $END_TIME - $START_TIME ))
echo "$difference seconds"
