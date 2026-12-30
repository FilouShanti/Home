#!/bin/bash
set -eu
cd "$(dirname "$0")"
if [[ ! -s assets/words.bin ]]; then bash quality/prepare.sh; fi
sdk="${ANDROID_HOME:-../android-sdk}"
tools="${BUILD_TOOLS:-$sdk/android-15}"
jar="${ANDROID_JAR:-$sdk/android-35/android.jar}"
mkdir -p out/{java,dex}
java -m jdk.compiler/com.sun.tools.javac.Main -source 8 -target 8 -encoding UTF-8 -bootclasspath "$tools/core-lambda-stubs.jar:$jar" -d out/java src/*.java
"$tools/d8" --min-api 29 --lib "$jar" --output out/dex $(find out/java -name '*.class')
"$tools/aapt2" compile --dir res -o out/res.zip
"$tools/aapt2" link -I "$jar" -o out/base.apk --manifest AndroidManifest.xml -A assets out/res.zip
(cd out/dex && zip -q ../base.apk classes*.dex)
"$tools/zipalign" -f -p 4 out/base.apk out/aligned.apk
"$tools/apksigner" sign --ks "${KEYSTORE:?}" --ks-pass env:STOREPASS --out out/Home_6.2.apk out/aligned.apk
"$tools/apksigner" verify --verbose --print-certs out/Home_6.2.apk
"$tools/aapt2" dump badging out/Home_6.2.apk|head -13
