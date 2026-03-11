### `png`如何转为`astc`格式的`ktx2`？

- 1、下载安装`KTX-Software`

打开链接：
https://github.com/KhronosGroup/KTX-Software/releases

选择对应版本及平台下载

- 2、安装并检查安装是否成功

安装按照引导提示即可，安装完毕可打开shell终端验证命令

```sh
toktx -v
```

- 3、尝试用命令行将`png`转为`ktx2`

```sh
# 基本用法：压缩为 ASTC 4x4 格式
toktx --t2 --encode astc --astc_blk_d 4x4 output.ktx2 input.png

# 带 mipmaps
toktx --t2 --genmipmap --encode astc --astc_blk_d 4x4 --linear output.ktx2 input.png

# 更高压缩率 (6x6 块)
toktx --t2 --encode astc --astc_blk_d 6x6 --linear output.ktx2 input.png

# 更高质量 (更小的块)
toktx --t2 --encode astc --astc_blk_d 4x4 --linear --astc_quality thorough output.ktx2 input.png
```

参数说明

| 参数 | 说明 |
|------|------|
| `--t2` | 生成 KTX2 格式 |
| `--encode astc` | 使用 ASTC 编码 |
| `--astc_blk_d` | ASTC 块大小（4x4, 5x5, 6x6, 8x8 等）<br>• `4x4`: 最高质量，较大文件<br>• `6x6`: 平衡质量和大小<br>• `8x8`: 最高压缩率，较低质量 |
| `--astc_quality` | 质量等级（fastest, fast, medium, thorough, exhaustive） |
| `--genmipmap` | 自动生成 mipmap 层级 |

- 4、编写shell脚本批量处理spine资源

```sh
#!/bin/bash
# convert-spine-textures.sh - 批量转换Spine纹理

# 要处理的spine资源目录
INPUT_DIR="./src/assets/spines/alien"
# 要输出的ktx2目录，正常跟png资源放同级目录即可，方便使用和降级
OUTPUT_DIR="./src/assets/spines/alien"

mkdir -p "$OUTPUT_DIR"

for png in "$INPUT_DIR"/*.png; do
  filename=$(basename "$png" .png)

  toktx --t2 --encode astc --astc_blk_d 6x6 --linear \
    "$OUTPUT_DIR/$filename.ktx2" "$png"
  echo "转换完成: $filename.ktx2"

done

echo "全部转换完成！"
```