// 生成幂集：一个集合的 幂集 是 它所有子集的集合。
/*
例如：
原集合 S = [1, 2, 3]，它的幂集是：
[
combinationIndex
       0                 [],        // 空集
       1                 [1],
       2                 [2],
       4                 [3],
       3                 [1, 2],
       5                 [1, 3],
       6                 [2, 3],
       7                 [1, 2, 3]
]
一共有 2^n 个子集（n 是原集合元素个数）。
*/
export default function bwPowerSet(originalSet){
  //子集
  const subSets = [];
  //我们将具有2^n可能的组合（其中n是原始集合的长度）。
  //是因为对于原始集的每个元素，我们将决定是否包括与否（每个设置元素的2个选项）。
  const numberOfCombinations = 2 ** originalSet.length;
  //二进制表示中的每个数字在0到2^n的范围内确实需要我们所需的内容：
  //它以其位（0或1）表示是否包括集合中的相关元素。
  //例如，对于集合{1，2，3} 0b010的二进制数意味着我们需要
  //仅在当前集合中包含“2”。
  for(let combinationIndex = 0; combinationIndex < numberOfCombinations; combinationIndex++) {
    const subSet = []
    for (let setElementIndex = 0; setElementIndex < originalSet.length; setElementIndex++) {
      if(combinationIndex & (1 << setElementIndex)){
        subSet.push(originalSet[setElementIndex]);
      }
    }
    subSets.push(subSet);
  }
  return subSets;
}
